# OBS Todo List Overlay

> A SvelteKit-based overlay and management UI for displaying and editing todo lists in OBS Studio, with URL-based configuration and live preview.

---

## Features

- **Overlay for OBS**: Display a todo list as a browser source in OBS, with transparent or chroma key (green screen) background.
- **Management UI**: Edit your todo list, status, and preview changes live. Generate a shareable URL for OBS.
- **URL-based Configuration**: All overlay data is encoded as a base64 JSON string in the URL (`/todo?todo=...`).
- **Vergins UI Components**: Modern, accessible UI for editing and previewing todos.
- **Live Preview**: See your overlay as it will appear in OBS, including chroma key mode.
- **Copy-to-Clipboard**: Easily copy the generated overlay URL for use in OBS.

---

## Quick Start

### 1. Install dependencies

```sh
pnpm install
# or
npm install
```

### 2. Start the development server

```sh
pnpm run dev
# or
npm run dev
```

### 3. Open the Management UI

Go to [http://localhost:5173/manage](http://localhost:5173/manage) to edit your todo list, preview the overlay, and generate the OBS URL.

### 4. Add to OBS

1. In OBS, add a **Browser Source**.
2. Paste the generated URL from the management page (e.g., `http://localhost:5173/todo?todo=...`).
3. Set Width: `1920`, Height: `1080` (or your preferred size).
4. For green screen: enable "Chroma Key" in the management UI and add a Chroma Key filter in OBS.
5. For transparency: leave chroma key disabled.

---

## Overlay URL Format

The overlay is configured via a base64-encoded JSON string in the `todo` query parameter:

```
/todo?todo=BASE64_ENCODED_JSON[&chroma=true]
```

Example JSON:

```json
{
  "status": "active",
  "todos": [
    {"id": 1, "text": "Task 1", "completed": false},
    {"id": 2, "text": "Task 2", "completed": true}
  ]
}
```

---

## Project Structure

```
src/
  routes/
    +page.svelte        # Landing page
    +error.svelte       # 404 handler
    manage/+page.svelte # Management UI
    todo/+page.svelte   # Overlay display
  lib/
    components/         # Reusable Svelte components
    utils.ts            # Base64 encode/decode, helpers
static/                 # Static assets
```

---

## Development Notes

- Uses [Vergins](https://www.npmjs.com/package/vergins) for UI components.
- Overlay page (`/todo`) is read-only and styled for OBS (transparent or chroma key background).
- Management page (`/manage`) provides full editing, preview, and URL generation.
- All data is stored in the URL; no backend or database required.

---

## License

MIT
