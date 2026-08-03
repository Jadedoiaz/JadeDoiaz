"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Photo = { id: string; storage_path: string; alt_text: string | null; moderation_status: string };

export function PhotoManager({ userId, initialPhotos }: { userId: string; initialPhotos: Photo[] }) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function upload(file: File) {
    if (photos.length >= 20) return setStatus("Your 20-photo limit has been reached.");
    if (!file.type.startsWith("image/") || file.size > 10 * 1024 * 1024) return setStatus("Choose an image under 10 MB.");
    setBusy(true); setStatus("");
    const supabase = createClient();
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
    const path = `${userId}/${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("profile-photos").upload(path, file, { cacheControl: "3600" });
    if (uploadError) { setBusy(false); return setStatus(uploadError.message); }
    const { data, error } = await supabase.from("profile_photos").insert({ profile_id: userId, storage_path: path, alt_text: "Member profile photo" }).select("id, storage_path, alt_text, moderation_status").single();
    if (error) { await supabase.storage.from("profile-photos").remove([path]); setBusy(false); return setStatus(error.message); }
    setPhotos((current) => [...current, data]); setBusy(false); setStatus("Photo uploaded for moderation.");
  }
  async function remove(photo: Photo) {
    setBusy(true); const supabase = createClient();
    const { error } = await supabase.from("profile_photos").delete().eq("id", photo.id);
    if (!error) await supabase.storage.from("profile-photos").remove([photo.storage_path]);
    setPhotos((current) => current.filter((item) => item.id !== photo.id)); setBusy(false); setStatus(error?.message ?? "Photo removed.");
  }
  return <section className="account-panel"><div className="account-panel-head"><div><p className="eyebrow">Profile media</p><h2>Photos</h2></div><strong>{photos.length}/20</strong></div><p>Uploads are private by default and marked pending until moderation is complete.</p><label className="button button-outline photo-upload">{busy ? "Working…" : "Upload photo"}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={busy} onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file); event.target.value = ""; }} /></label>{status && <p className="form-message" role="status">{status}</p>}<div className="photo-record-grid">{photos.map((photo) => <article key={photo.id}><span>{photo.moderation_status}</span><small>{photo.storage_path.split("/").pop()}</small><button type="button" onClick={() => void remove(photo)} disabled={busy}>Remove</button></article>)}</div></section>;
}
