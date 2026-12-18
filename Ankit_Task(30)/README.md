# Task 30 — Offline Chess Game

A two-player local chess game built with React and Vite.

## Features
- 8×8 chessboard with the standard starting position
- Turn-based two-player play
- Legal move filtering, check, checkmate, and stalemate detection
- Castling, en passant, and pawn promotion
- 10-minute clocks for both players
- Move history in algebraic-style notation
- Undo, board flip, and new game controls

## Run locally
1. Install Node.js 18 or newer.
2. Open this project folder in VS Code.
3. Run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Project structure
```text
Ankit_Task30_Chess_Fixed/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── style.css
    └── engine/
        └── chess.js
```
