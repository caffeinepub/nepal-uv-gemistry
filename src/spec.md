# Specification

## Summary
**Goal:** Let admins upload local images to the Gallery and have them stored and served directly from the Motoko canister.

**Planned changes:**
- Add an admin-only backend method to upload image bytes (with content type), persist them across upgrades, and return a website-accessible URL/path for use as an `<img src>`.
- Add a backend HTTP interface to publicly serve uploaded image bytes at the returned URL/path.
- Update the Admin Dashboard Gallery management UI to include an “Upload Image” control (file picker) that uploads the file, fills/updates the gallery entry with the returned URL/path, and preserves the existing manual URL/path input workflow.
- Add loading/error states during upload (disable controls while uploading; display backend error messages).
- Update Admin Help text to explain both adding methods: uploading a local file or pasting a website-accessible path/URL (including `/assets/generated/...` and external `https://...` URLs).

**User-visible outcome:** Admins can upload a local image from the Gallery admin tab, automatically get a usable URL/path saved into the gallery entry, and the public Gallery can display the uploaded images via that URL.
