# צא מזה - משחק המילים החברתי (Word Escape)

A Hebrew social word-guessing game built as a single-page static web app ready for **GitHub Pages**.

## Features

- **Single-device mode (`מכשיר בודד`)**: Pass one phone/computer between 2–4 teams (works offline too, plus optional live spectator code when online).
- **Multi-device rooms (`חדר קבוצות`)**: Serverless peer-to-peer WebRTC multiplayer powered by PeerJS — create a 4-digit room code or share a direct `?room=XXXX` invite link so each team plays from its own phone with live synced timer, scoreboard, and spectator view.
- **360+ curated Hebrew words** across Family, Classic, Challenging, and Mixed categories.
- **Steal Stations (`תחנות גניבה`) & Last-Word Steal** mechanics with editable end-of-turn review and built-in Web Audio sound effects.

## Hosting on GitHub Pages

1. Push this repository to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your game will be live at `https://<your-username>.github.io/<repo-name>/`.

## Running Locally

Open `index.html` directly in your browser, or run any static HTTP server:

```bash
python3 -m http.server 8000
```
