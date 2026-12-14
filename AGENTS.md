# Project Agent Rules

## 1. Browser Snapshots & Interactive Verification
- Whenever taking screenshots, inspecting rendered UI, or checking interactive behavior on a local preview/dev server, launch an isolated **headless Google Chrome** instance with **remote debugging** (`--headless=new --remote-debugging-port=9222 --user-data-dir=<temp_dir>`) and drive it via Chrome DevTools Protocol (CDP) scripts (e.g., scrolling, clicking interactive toggles/tabs, checking layout geometry, and capturing PNG screenshots via `Page.captureScreenshot`).

## 2. Walkthrough Artifacts
- Do **not** generate `walkthrough.md` files or `walkthrough.md` artifacts after implementing changes unless the user explicitly asks for one.
