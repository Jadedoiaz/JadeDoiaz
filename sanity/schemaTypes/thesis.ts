import { defineArrayMember, defineField, defineType } from "sanity";

export const thesis = defineType({
  name: "thesis",
  title: "Scholarly Thesis",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required().max(140) }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "abstract", title: "Abstract", type: "text", rows: 5, validation: (rule) => rule.required().max(1200) }),
    defineField({ name: "accessTier", title: "Access tier", type: "string", initialValue: "FREE", options: { list: ["FREE", "VIBE"] }, validation: (rule) => rule.required() }),
    defineField({ name: "publishedAt", title: "Published at", type: "datetime" }),
    defineField({ name: "lastReviewedAt", title: "Last reviewed at", type: "datetime" }),
    defineField({ name: "reviewedBy", title: "Reviewed by", type: "string" }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          marks: {
            annotations: [
              defineArrayMember({
                name: "citationMark",
                title: "Citation",
                type: "object",
                fields: [
                  defineField({ name: "source", title: "Source", type: "reference", to: [{ type: "citation" }], validation: (rule) => rule.required() }),
                  defineField({ name: "locator", title: "Page / section", type: "string" })
                ]
              })
            ]
          }
        }),
        defineArrayMember({ name: "answerSummary", title: "Answer summary", type: "object", fields: [
          defineField({ name: "question", title: "Question", type: "string", validation: (rule) => rule.required() }),
          defineField({ name: "answer", title: "Concise answer", type: "text", validation: (rule) => rule.required().max(600) })
        ] }),
        defineArrayMember({ name: "callout", title: "Educational callout", type: "object", fields: [
          defineField({ name: "label", title: "Label", type: "string" }),
          defineField({ name: "text", title: "Text", type: "text", validation: (rule) => rule.required() })
        ] })
      ]
    }),
    defineField({ name: "references", title: "Reference list", type: "array", of: [defineArrayMember({ type: "reference", to: [{ type: "citation" }] })] }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string", validation: (rule) => rule.max(60) }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", validation: (rule) => rule.max(160) }),
    defineField({ name: "keywords", title: "Keywords", type: "array", of: [defineArrayMember({ type: "string" })] })
  ],
  preview: { select: { title: "title", subtitle: "accessTier" } }
});
