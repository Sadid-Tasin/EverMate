# Shorol — Senior Care Companion

A senior-friendly React + Vite web application for the Grandma-Proof hackathon theme.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Current pages

- Landing page with responsive product-style hero and feature sections
- Dashboard with reminders, quick access, and family contacts
- Reminder manager (create, edit, delete, complete, daily repeat)
- Voice assistant (browser Web Speech API where supported)
- Ask Shorol (currently demo responses, not a live AI service)
- Family contacts (call and WhatsApp links)
- Emergency information (confirmation before opening the dialer)
- Learning Center (lesson catalogue UI; lesson content is a future task)
- Daily Tools (local notes, task checklist, simple calculator)
- Accessibility settings (font size, contrast, dark mode, larger buttons, calm screen)

## Data and limitations

Most prototype data is stored in this browser's localStorage. It is not synced between devices and is not a production account system.

- Ask Shorol currently uses prepared demo answers. A real AI integration needs a secure backend/serverless function.
- Voice recognition depends on browser and device support. Chrome/Edge generally provide the best support.
- Browser notifications require permission and may not fire when the app/browser is closed.
- Learning Center currently provides a lesson catalogue; full lesson content and progress tracking remain to be implemented.
- Family dashboard, authentication, cloud database, PWA/offline sync, and secure shared access are future development tasks.

## Security notes

Never place AI provider API keys in frontend source code or commit secrets to GitHub. Use a backend or serverless function and environment variables. Do not use this prototype as a medical or emergency response service.

## Hackathon testing

Test the application with at least one real older adult, with their consent. Record genuine feedback, observe where they struggle, improve the UI, and document the actual changes. Do not invent testing evidence.
