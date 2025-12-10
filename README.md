# Minesweeper Game

A simple minesweeper game built with Next.js and TypeScript.

## Features

- 10x10 grid with 15 mines
- Left-click to reveal cells
- Right-click to flag potential mines
- Automatic reveal of empty areas
- Win/lose detection
- Mine counter
- New game button

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Play

- **Left-click** on a cell to reveal it
- **Right-click** on a cell to place/remove a flag
- Numbers indicate how many mines are adjacent to that cell
- Reveal all non-mine cells to win
- If you reveal a mine, you lose

## Customization

You can modify the game settings in `app/components/Minesweeper.tsx`:

- `ROWS`: Number of rows (default: 10)
- `COLS`: Number of columns (default: 10)
- `MINES`: Number of mines (default: 15)
