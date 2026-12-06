/* Domina Jade Doiaz — shared behavior */

(function () {
  "use strict";

  /* ---------- Navigation ---------- */
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");

  function onScroll() {
    if (window.scrollY > 40) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      toggle.classList.toggle("open");
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.classList.remove("open");
        links.classList.remove("open");
      });
    });
  }

  /* ---------- Entrance veil (home only) ---------- */
  var veil = document.getElementById("veil");
  if (veil) {
    if (sessionStorage.getItem("veil-dismissed")) {
      veil.classList.add("dismissed");
    }
    var enter = veil.querySelector(".veil-enter");
    if (enter) {
      enter.addEventListener("click", function () {
        veil.classList.add("dismissed");
        sessionStorage.setItem("veil-dismissed", "1");
      });
    }
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  async function sendForm(form, payload, status) {
    const button = form.querySelector('[type="submit"]');
    if (button.disabled) return false;
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch("https://formspree.io/f/mjkwjlva", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Submission failed");
      status.textContent = "";
      return true;
    } catch {
      status.textContent = "Your message could not be sent. Please try again.";
      return false;
    } finally {
      button.disabled = false;
    }
  }
  var form = document.getElementById("petition-form");
  if (form) {
    form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var get = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };

      var lines = [
        "PETITION — submitted via jadedoiaz.com",
        "----------------------------------------",
        "Name: " + get("p-name"),
        "Email: " + get("p-email"),
        "City / where you hope to meet: " + get("p-city"),
        "Age: " + get("p-age"),
        "Experience level: " + get("p-experience"),
        "",
        "Your interests:",
        get("p-interests"),
        "",
        "Your limits:",
        get("p-limits"),
        "",
        "Requested dates & engagement length: " + get("p-dates"),
        "Screening method: " + get("p-screening"),
        "How did you find Her?: " + get("p-found"),
        "",
        "Anything She should know:",
        get("p-notes"),
      ];

      var subject = "Petition for Consideration — " + (get("p-name") || "Applicant");
      if (!await sendForm(form, { _subject: subject, email: get("p-email"), message: lines.join("\n") }, document.getElementById("petition-status"))) return;

      var confirm = document.getElementById("petition-confirm");
      if (confirm) {
        confirm.classList.add("visible");
        form.style.display = "none";
        confirm.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  /* ---------- Private list (Cities) ---------- */
  var listForm = document.getElementById("private-list-form");
  if (listForm) {
    listForm.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      var email = document.getElementById("pl-email").value.trim();
      var city = document.getElementById("pl-city").value.trim();
      var note = document.getElementById("pl-note");
      if (await sendForm(listForm, { _subject: "Private list introduction", email: email, city: city }, note)) {
        listForm.reset();
        note.textContent = "Your introduction has been received.";
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
