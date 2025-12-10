'use client';

import { useState, useEffect } from 'react';
import './Minesweeper.css';

type Cell = {
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
};

type Board = Cell[][];

const ROWS = 10;
const COLS = 10;
const MINES = 15;

export default function Minesweeper() {
  const [board, setBoard] = useState<Board>([]);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [minesLeft, setMinesLeft] = useState(MINES);

  useEffect(() => {
    initializeBoard();
  }, []);

  const initializeBoard = () => {
    const newBoard: Board = Array(ROWS)
      .fill(null)
      .map(() =>
        Array(COLS)
          .fill(null)
          .map(() => ({
            isMine: false,
            isRevealed: false,
            isFlagged: false,
            neighborMines: 0,
          }))
      );

    // Place mines randomly
    let minesPlaced = 0;
    while (minesPlaced < MINES) {
      const row = Math.floor(Math.random() * ROWS);
      const col = Math.floor(Math.random() * COLS);

      if (!newBoard[row][col].isMine) {
        newBoard[row][col].isMine = true;
        minesPlaced++;
      }
    }

    // Calculate neighbor mines
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (!newBoard[row][col].isMine) {
          newBoard[row][col].neighborMines = countNeighborMines(newBoard, row, col);
        }
      }
    }

    setBoard(newBoard);
    setGameOver(false);
    setGameWon(false);
    setMinesLeft(MINES);
  };

  const countNeighborMines = (board: Board, row: number, col: number): number => {
    let count = 0;
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const newRow = row + i;
        const newCol = col + j;
        if (
          newRow >= 0 &&
          newRow < ROWS &&
          newCol >= 0 &&
          newCol < COLS &&
          board[newRow][newCol].isMine
        ) {
          count++;
        }
      }
    }
    return count;
  };

  const revealCell = (row: number, col: number) => {
    if (gameOver || gameWon || board[row][col].isRevealed || board[row][col].isFlagged) {
      return;
    }

    const newBoard = [...board];
    newBoard[row][col].isRevealed = true;

    if (newBoard[row][col].isMine) {
      // Game over - reveal all mines
      for (let i = 0; i < ROWS; i++) {
        for (let j = 0; j < COLS; j++) {
          if (newBoard[i][j].isMine) {
            newBoard[i][j].isRevealed = true;
          }
        }
      }
      setGameOver(true);
    } else if (newBoard[row][col].neighborMines === 0) {
      // Reveal neighbors if no mines nearby
      revealNeighbors(newBoard, row, col);
    }

    setBoard(newBoard);
    checkWin(newBoard);
  };

  const revealNeighbors = (board: Board, row: number, col: number) => {
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const newRow = row + i;
        const newCol = col + j;
        if (
          newRow >= 0 &&
          newRow < ROWS &&
          newCol >= 0 &&
          newCol < COLS &&
          !board[newRow][newCol].isRevealed &&
          !board[newRow][newCol].isFlagged
        ) {
          board[newRow][newCol].isRevealed = true;
          if (board[newRow][newCol].neighborMines === 0) {
            revealNeighbors(board, newRow, newCol);
          }
        }
      }
    }
  };

  const toggleFlag = (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    if (gameOver || gameWon || board[row][col].isRevealed) {
      return;
    }

    const newBoard = [...board];
    newBoard[row][col].isFlagged = !newBoard[row][col].isFlagged;
    setBoard(newBoard);
    setMinesLeft(minesLeft + (newBoard[row][col].isFlagged ? -1 : 1));
  };

  const checkWin = (board: Board) => {
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (!board[row][col].isMine && !board[row][col].isRevealed) {
          return;
        }
      }
    }
    setGameWon(true);
  };

  const getCellContent = (cell: Cell) => {
    if (cell.isFlagged) {
      return '🚩';
    }
    if (!cell.isRevealed) {
      return '';
    }
    if (cell.isMine) {
      return '💣';
    }
    if (cell.neighborMines === 0) {
      return '';
    }
    return cell.neighborMines;
  };

  const getCellClassName = (cell: Cell) => {
    let className = 'cell';
    if (cell.isRevealed) {
      className += ' revealed';
      if (cell.isMine) {
        className += ' mine';
      } else if (cell.neighborMines > 0) {
        className += ` number-${cell.neighborMines}`;
      }
    }
    return className;
  };

  return (
    <div className="minesweeper">
      <div className="header">
        <div className="info">
          <span>Mines: {minesLeft}</span>
        </div>
        <button onClick={initializeBoard} className="reset-btn">
          New Game
        </button>
      </div>
      {gameOver && <div className="message lose">Game Over! You hit a mine!</div>}
      {gameWon && <div className="message win">Congratulations! You won!</div>}
      <div className="board">
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((cell, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={getCellClassName(cell)}
                onClick={() => revealCell(rowIndex, colIndex)}
                onContextMenu={(e) => toggleFlag(e, rowIndex, colIndex)}
              >
                {getCellContent(cell)}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="instructions">
        <p>Left click to reveal a cell</p>
        <p>Right click to flag a mine</p>
      </div>
    </div>
  );
}
