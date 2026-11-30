# A Little Surprise for Jiya 💌

A responsive, single-page date invitation built with semantic HTML, modern CSS, and vanilla JavaScript.

## Run locally

1. Open this folder in VS Code.
2. Install the **Live Server** extension (or use any local static server).
3. Right-click `index.html` → **Open with Live Server**.
4. Test the experience at desktop and mobile viewport sizes.

You can also open `index.html` directly in a browser. A local server is recommended for consistent development behaviour.

## Customize the message

Open `index.html` and edit the copy in the message card. The name Jiya is currently written in the page title, intro, note, question, and success screen.

## Optional background music

Add an MP3 file that you have permission to use at:

`assets/audio/soft-music.mp3`

The music button appears only when the browser successfully loads the audio file. Browsers generally require a user gesture before audio can play, so music starts only after the visitor taps the control.

## Publish

This is a static site; no build step or backend is required. Deploy the whole folder to GitHub Pages, Netlify, or another static host. Keep the relative paths (`css/style.css`, `js/script.js`) unchanged.

## Notes

- The “Not this time” option is intentionally a real, respectful choice.
- Date preference is held in browser memory only. No information is sent to a server.
- `prefers-reduced-motion` is respected for visitors who request reduced animation.
- Use your own licensed images/audio if you decide to add media.
# date-invitation
