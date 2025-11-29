# Copilot Instructions: OBS Todo List Overlay

## Project Overview
A SvelteKit-based OBS (Open Broadcaster Software) todo list overlay application with URL-based configuration. The overlay accepts base64-encoded JSON via URL parameters, and includes a management UI for editing and generating overlay URLs.

## Tech Stack
- **Framework**: SvelteKit
- **UI Library**: Vergins (https://www.npmjs.com/package/vergins, https://project-vernix.vercel.app/docs)
- **Routing**: SvelteKit file-based routing
- **Data Flow**: URL parameters with base64-encoded JSON

## Architecture

### Pages & Routes
1. **`/` (Landing Page)**: Welcome page with quick start guide
   - Overview of the application
   - Step-by-step instructions
   - Links to management page

2. **`/todo` (Overlay Page)**: Displays todo list for OBS
   - Accepts `?todo=` query parameter with base64-encoded JSON
   - Transparent background for OBS compatibility
   - Read-only display (no user interactions)

3. **`/manage` (Editor/Admin Page)**: Management interface
   - Edit todo items and status using Vergins components
   - Live preview of overlay
   - Generate base64-encoded URL
   - Copy-to-clipboard for OBS setup

4. **404 Handling**: Redirects to homepage after 2 seconds

### Data Format
URL parameter format: `/todo?todo=BASE64_ENCODED_JSON`

Example JSON structure:
```json
{
  "status": "active",
  "todos": [
    {"id": 1, "text": "Task 1", "completed": false},
    {"id": 2, "text": "Task 2", "completed": true}
  ]
}
```

## Project Structure
```
/src
  /routes
    +page.svelte           - Landing page with guide
    +error.svelte          - 404 handler (redirects to /)
    /todo
      +page.svelte         - OBS overlay page (reads ?todo= param)
    /manage
      +page.svelte         - Management/editor page
  /lib
    /components            - Reusable Svelte components
    utils.ts              - Base64 encode/decode utilities
/static                    - Static assets
```

## Development Workflow

### Setup
```bash
npm create svelte@latest .
npm install
npm install vergins  # UI component library
npm run dev
```

### Testing in OBS
1. Run dev server: `npm run dev` (typically http://localhost:5173)
2. In OBS: Add Browser Source → URL: `http://localhost:5173/todo?todo=<encoded_string>`
3. Set Width/Height (e.g., 1920x1080), check "Shutdown source when not visible"
4. Use `/manage` page to generate test URLs

### Building for Production
```bash
npm run build
npm run preview  # Test production build
```

## Key Implementation Patterns

### Base64 Encoding/Decoding
```typescript
// In src/lib/utils.ts
export function encodeConfig(config: object): string {
  return btoa(JSON.stringify(config));
}

export function decodeConfig(encoded: string): object {
  return JSON.parse(atob(encoded));
}
```

### OBS Overlay Styling
- Set body background to `transparent` in app.css
- Use high contrast colors (white text on dark/transparent)
- Position absolute for fixed overlay placement
- Test visibility on various stream backgrounds

### Vergins Component Usage
Use Vergins components in `/manage` page for:
- Input fields for todo text
- Checkboxes for completion status
- Buttons for add/remove/copy actions
- Card components for todo item display

## Notes
- Test across different OBS versions and platforms (Windows/Mac/Linux)
- Consider providing both light and dark themes
- Document browser source settings (Width, Height, CSS, FPS)
