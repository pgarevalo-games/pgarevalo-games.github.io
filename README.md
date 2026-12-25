<p align="center">
  <img src="assets/icon.png" alt="pgarevalo-games" width="112" />
</p>

# 🎮 pgarevalo-games

Web games hub for the **pgarevalo-games** organization, published at **[https://games.pgarevalo.com](https://games.pgarevalo.com)** with an **ES / EN** language switcher synced across games.

## Published Games

- **[Math Jump](https://games.pgarevalo.com/mathjump/)** — Educational 2D math platformer covering Grades 1–10 (`1º Primaria` to `4º ESO`) in 1-player or turn-based 2-player mode (`ES / EN`).
- **[RoscoKids](https://games.pgarevalo.com/roscokids/)** — Voice-first Spanish alphabet wheel game (*El Rosco*) for 1 or 2 players (ages 4–16 and adults across 3 difficulty levels).

## How to Add a New Game

1. Create a public repository under `pgarevalo-games` (for example, `pgarevalo-games/my-game`).
2. Enable **GitHub Pages** in that repository (leave **Custom domain** blank).
3. *(Optional)* Add a `1280×640` banner at `assets/social-preview.png` inside the game repository so its hub card automatically displays cover artwork.
4. *(Optional)* Include `<script defer src="/assets/analytics.js" data-optional="analytics"></script>` in the game's `<head>` to inherit shared GA4 analytics and `window.pgTrack(event, params)`.
5. The game will automatically be served at `https://games.pgarevalo.com/my-game/` and listed on the hub page.
