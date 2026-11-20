# Architecture
- Keep training data, image paths and form labels in runtime Markdown so static hosting can update content without rebuilding JavaScript.
- Training inquiries use FormSubmit directly from the static client; do not introduce storage or server code for this chosen delivery destination.
- Downloaded training media uses asset pointers and absolute hosted asset URLs in Markdown so images also resolve on external static hosting.
- The static /admin editor only exports Markdown locally; never simulate admin authorization or write hosted content from the client, because static FTP hosting has no trusted write service.
- Editor fields, categories and labels live in runtime content/admin.md; serialize exports with js-yaml to preserve valid frontmatter and existing facet data.