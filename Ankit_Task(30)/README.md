# Ankit_Task(30) — React Offline Chess Game

A two-player, local chess game built with React. The chess rules are implemented in the project's own JavaScript engine; no chess library is used.

## Features
- 8×8 board with the standard starting position.
- Legal move validation for pawns, rooks, knights, bishops, queens and kings.
- Check, checkmate and stalemate detection.
- Castling on both sides and en passant.
- Pawn promotion with a choice of queen, rook, bishop or knight.
- White and Black take alternating turns.
- Separate 10-minute countdown clocks; only the active player's clock runs.
- Move history in algebraic-style chess notation (SAN).
- Captured pieces disappear from the board.
- Optional undo, board flip and new-game controls.
- Responsive layout for desktop and mobile.

## Run locally
1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost address printed by Vite.

## Build for deployment
Run `npm run build`. The production files will be generated in `dist`.

## Notes
- This is a local two-player game on one device; it does not include online multiplayer.
- The timer starts when the page loads. Use **New game** to reset both clocks and the board.
- The chess rules are implemented in `src/engine/chess.js` without an external chess-rules package.
