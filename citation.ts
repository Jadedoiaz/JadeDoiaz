// Example Sanity schema. Install in a separate Sanity Studio workspace.
import { defineArrayMember, defineField, defineType } from "sanity";

export const citation = defineType({
  name: "citation",
  title: "Citation (APA 7)",
  type: "document",
  fields: [
    defineField({ name: "sourceType", title: "Source type", type: "string", options: { list: ["journal", "book", "chapter", "report", "website", "thesis", "other"] }, validation: (rule) => rule.required() }),
    defineField({
      name: "authors",
      title: "Authors",
      type: "array",
      of: [defineArrayMember({ type: "object", fields: [
        defineField({ name: "family", title: "Family name", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "given", title: "Given name / initials", type: "string" })
      ] })]
    }),
    defineField({ name: "year", title: "Publication year", type: "number" }),
    defineField({ name: "title", title: "Work title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "containerTitle", title: "Journal / book / site", type: "string" }),
    defineField({ name: "volume", title: "Volume", type: "string" }),
    defineField({ name: "issue", title: "Issue", type: "string" }),
    defineField({ name: "pages", title: "Pages", type: "string" }),
    defineField({ name: "publisher", title: "Publisher", type: "string" }),
    defineField({ name: "doi", title: "DOI", type: "string" }),
    defineField({ name: "url", title: "URL", type: "url" }),
    defineField({ name: "accessedAt", title: "Accessed at", type: "date" }),
    defineField({ name: "verified", title: "Editorially verified", type: "boolean", initialValue: false }),
    defineField({ name: "verificationNotes", title: "Verification notes", type: "text" })
  ],
  preview: { select: { title: "title", subtitle: "containerTitle" } }
});
