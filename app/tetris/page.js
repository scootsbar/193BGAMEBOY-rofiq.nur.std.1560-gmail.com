'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

// Tetris board size
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 15;

// Tetromino shapes
const TETROMINOS = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: 'bg-cyan-500',
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: 'bg-blue-500',
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: 'bg-orange-500',
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: 'bg-yellow-500',
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: 'bg-green-500',
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: 'bg-purple-500',
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: 'bg-red-500',
  },
};

// Create blank board
const createBoard = () => 
  Array.from(Array(BOARD_HEIGHT), () => Array(BOARD_WIDTH).fill(0));

// Random tetromino
const randomTetromino = () => {
  const keys = Object.keys(TETROMINOS);
  const key = keys[Math.floor(Math.random() * keys.length)];
  return {
    shape: TETROMINOS[key].shape,
    color: TETROMINOS[key].color,
    pos: { x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 },
  };
};

export default function Tetris() {
  const [board, setBoard] = useState(createBoard());
  const [player, setPlayer] = useState(randomTetromino());
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [level, setLevel] = useState(1);
  const [linesCleared, setLinesCleared] = useState(0);
  const [dropTime, setDropTime] = useState(120);
  const [gameBoard, setGameBoard] = useState(createBoard());
  const [showGameOverModal, setShowGameOverModal] = useState(false);
  const [showLoveMessageModal, setShowLoveMessageModal] = useState(false);

  // Disabling zoom on double-tap for mobile devices
  useEffect(() => {
    // Add meta tag to prevent zooming
    const metaTag = document.createElement('meta');
    metaTag.name = 'viewport';
    metaTag.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
    document.getElementsByTagName('head')[0].appendChild(metaTag);
    
    // Add touch-action CSS to prevent double-tap zoom
    const style = document.createElement('style');
    style.innerHTML = `
      * {
        touch-action: manipulation;
      }
    `;
    document.head.appendChild(style);
    
    // Clean up on unmount
    return () => {
      document.getElementsByTagName('head')[0].removeChild(metaTag);
      document.head.removeChild(style);
    };
  }, []);

  // Update board with current player position and fixed pieces
  const updateBoard = useCallback(() => {
    // Copy the existing game board with fixed pieces
    const newBoard = [...gameBoard.map(row => [...row])];
    
    // Draw current tetromino on board
    player.shape.forEach((row, y) => {
      row.forEach((value, x) => {
        if (value !== 0) {
          const boardX = player.pos.x + x;
          const boardY = player.pos.y + y;
          
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            newBoard[boardY][boardX] = player.color;
          }
        }
      });
    });
    
    setBoard(newBoard);
  }, [player, gameBoard]);

  // Check for completed rows and clear them
  const sweepRows = useCallback(() => {
    let rowsCleared = 0;
    
    // Check for completed rows (all cells are filled)
    const newBoard = gameBoard.reduce((acc, row) => {
      // If every cell in the row is filled (not 0)
      if (row.every(cell => cell !== 0)) {
        rowsCleared++;
        // Add an empty row at the top
        acc.unshift(new Array(BOARD_WIDTH).fill(0));
        return acc;
      }
      acc.push(row);
      return acc;
    }, []);
    
    if (rowsCleared > 0) {
      // Update score based on number of rows cleared
      const pointsScored = [0, 40, 100, 300, 1200][rowsCleared] * level;
      setScore(prev => prev + pointsScored);
      
      // Update lines cleared
      setLinesCleared(prev => {
        const newLinesCleared = prev + rowsCleared;
        
        // Level up every 3 lines
        if (Math.floor(newLinesCleared / 3) > Math.floor(prev / 3)) {
          const newLevel = Math.floor(newLinesCleared / 3) + 1;
          setLevel(newLevel);
          // Speed up drop time as level increases
          setDropTime(Math.max(50, 120 - (newLevel - 1) * 10));
        }
        
        return newLinesCleared;
      });
      
      setGameBoard(newBoard);
    }
  }, [gameBoard, level]);

  // Check collision
  const checkCollision = useCallback((pos, shape) => {
    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        // Check we're on a tetromino cell
        if (shape[y][x] !== 0) {
          const boardX = pos.x + x;
          const boardY = pos.y + y;
          
          // Check boundary
          if (
            boardY < 0 ||
            boardY >= BOARD_HEIGHT ||
            boardX < 0 ||
            boardX >= BOARD_WIDTH ||
            // Check if cell is already filled
            (boardY >= 0 && gameBoard[boardY][boardX] !== 0)
          ) {
            return true;
          }
        }
      }
    }
    return false;
  }, [gameBoard]);

  // Move tetromino
  const movePlayer = useCallback((dir) => {
    const newPos = { ...player.pos, x: player.pos.x + dir };
    if (!checkCollision(newPos, player.shape)) {
      setPlayer(prev => ({ ...prev, pos: newPos }));
    }
  }, [player, checkCollision]);

  // Rotate tetromino
  const rotatePlayer = useCallback(() => {
    // Transpose and reverse rows to rotate 90 degrees
    const rotatedShape = player.shape[0].map((_, i) => 
      player.shape.map(row => row[i]).reverse()
    );
    
    // Wall kick attempts if rotation causes collision
    const originalX = player.pos.x;
    let offset = 0;
    
    // Try original position
    if (!checkCollision(player.pos, rotatedShape)) {
      setPlayer(prev => ({ ...prev, shape: rotatedShape }));
      return;
    }
    
    // Try moving left to avoid collision
    offset = -1;
    if (!checkCollision({ ...player.pos, x: originalX + offset }, rotatedShape)) {
      setPlayer(prev => ({ 
        ...prev, 
        shape: rotatedShape,
        pos: { ...prev.pos, x: originalX + offset }
      }));
      return;
    }
    
    // Try moving right to avoid collision
    offset = 1;
    if (!checkCollision({ ...player.pos, x: originalX + offset }, rotatedShape)) {
      setPlayer(prev => ({ 
        ...prev, 
        shape: rotatedShape,
        pos: { ...prev.pos, x: originalX + offset }
      }));
      return;
    }
    
    // If no valid rotation found, don't rotate
  }, [player, checkCollision]);

  // Drop tetromino one cell
  const dropPlayer = useCallback(() => {
    const newPos = { ...player.pos, y: player.pos.y + 1 };
    if (!checkCollision(newPos, player.shape)) {
      setPlayer(prev => ({ ...prev, pos: newPos }));
    } else {
      // We've hit something, fix the tetromino in place
      
      // Add to game board
      const newGameBoard = [...gameBoard.map(row => [...row])];
      player.shape.forEach((row, y) => {
        row.forEach((value, x) => {
          if (value !== 0) {
            const boardX = player.pos.x + x;
            const boardY = player.pos.y + y;
            
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              newGameBoard[boardY][boardX] = player.color;
            }
          }
        });
      });
      
      setGameBoard(newGameBoard);
      
      // Generate new tetromino
      const newTetromino = randomTetromino();
      setPlayer(newTetromino);
      
      // Check for game over - collision on initial spawn position
      // Hanya check game over jika ada balok di baris paling atas (y=0 & y=1)
      const isTopRowOccupied = newGameBoard[0].some(cell => cell !== 0) || newGameBoard[1].some(cell => cell !== 0);
      
      if (isTopRowOccupied && checkCollision({ x: Math.floor(BOARD_WIDTH / 2) - 1, y: 0 }, newTetromino.shape)) {
        setGameOver(true);
        setGameActive(false);
        setShowGameOverModal(true); // Menampilkan modal game over tahap pertama
      }
      
      // Check for completed rows
      sweepRows();
    }
  }, [player, checkCollision, gameBoard, sweepRows]);

  // Hard drop - move tetromino down until it collides
  const hardDrop = useCallback(() => {
    let newY = player.pos.y;
    
    while (!checkCollision({ ...player.pos, y: newY + 1 }, player.shape)) {
      newY += 1;
    }
    
    setPlayer(prev => ({ ...prev, pos: { ...prev.pos, y: newY } }));
    dropPlayer();
  }, [player, checkCollision, dropPlayer]);

  // Handle keydown
  const handleKeyDown = useCallback((e) => {
    if (!gameActive || gameOver) return;
    
    if (e.keyCode === 37) {      // Left arrow
      movePlayer(-1);
    } else if (e.keyCode === 39) { // Right arrow
      movePlayer(1);
    } else if (e.keyCode === 40) { // Down arrow
      dropPlayer();
    } else if (e.keyCode === 38) { // Up arrow
      rotatePlayer();
    } else if (e.keyCode === 32) { // Spacebar
      hardDrop();
    }
  }, [gameActive, gameOver, movePlayer, dropPlayer, rotatePlayer, hardDrop]);

  // Start game
  const startGame = () => {
    setGameBoard(createBoard());
    setBoard(createBoard());
    setPlayer(randomTetromino());
    setGameOver(false);
    setShowGameOverModal(false);
    setShowLoveMessageModal(false);
    setScore(0);
    setLevel(1);
    setLinesCleared(0);
    setDropTime(120);
    setGameActive(true);
  };

  // Handle Game Over Confirm
  const handleGameOverConfirm = () => {
    setShowGameOverModal(false);
    setShowLoveMessageModal(true); // Tampilkan modal pesan cinta setelah konfirmasi
  };

  // Close Love Message
  const closeLoveMessageModal = () => {
    setShowLoveMessageModal(false);
  };

  // Automatic drop interval
  useEffect(() => {
    let dropInterval = null;
    
    if (gameActive && !gameOver) {
      updateBoard();
      
      dropInterval = setInterval(() => {
        dropPlayer();
      }, dropTime);
    }
    
    return () => {
      if (dropInterval) clearInterval(dropInterval);
    };
  }, [gameActive, gameOver, updateBoard, dropPlayer, dropTime]);

  // Handle touch for mobile devices
  const handleTouchStart = useCallback((action) => {
    if (!gameOver && gameActive) {
      if (action === 'left') {
        movePlayer(-1);
      } else if (action === 'right') {
        movePlayer(1);
      } else if (action === 'rotate') {
        rotatePlayer();
      } else if (action === 'drop') {
        dropPlayer();
      }
    }
  }, [gameOver, gameActive, movePlayer, rotatePlayer, dropPlayer]);

  // Add keydown event listener
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 p-2 sm:p-4 flex items-center justify-center">
      <div className="w-full max-w-[320px] sm:max-w-md mx-auto bg-gray-900 border-4 border-yellow-300 rounded-xl overflow-hidden shadow-2xl p-3 sm:p-6">
        <div className="retro-screen bg-black rounded-lg p-2 sm:p-4 mb-3 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-center text-green-400 mb-1 sm:mb-2 retro-text">Tetris</h1>
          
          <div className="flex justify-between mb-1 sm:mb-2">
            <div className="text-yellow-300 retro-text text-xs sm:text-sm">Score: {score}</div>
            <div className="text-yellow-300 retro-text text-xs sm:text-sm">Level: {level}</div>
          </div>
          
          <div className="flex justify-between mb-2 sm:mb-4">
            <div className="text-yellow-300 retro-text text-xs sm:text-sm">Lines: {linesCleared}</div>
            {gameOver && !showGameOverModal && !showLoveMessageModal && <div className="text-red-500 retro-text text-xs sm:text-sm">GAME OVER</div>}
          </div>
          
          <div className="grid grid-cols-10 gap-0.5 bg-gray-800 p-1 border-2 border-gray-700 mb-3 sm:mb-4 mx-auto" style={{ maxWidth: '280px' }}>
            {board.map((row, y) => 
              row.map((cell, x) => (
                <div 
                  key={`${y}-${x}`} 
                  className={`w-[25px] h-[25px] sm:w-5 sm:h-5 ${cell || 'bg-gray-900'}`}
                />
              ))
            )}
          </div>
          
          <div className="grid grid-cols-3 gap-1 sm:gap-2 mb-3 sm:mb-4">
            <button 
              onClick={() => !gameOver && gameActive && movePlayer(-1)}
              className="bg-blue-500 h-8 sm:h-10 rounded-lg text-white retro-text text-xs flex items-center justify-center"
            >
              &lt;
            </button>
            <button 
              onClick={() => !gameOver && gameActive && rotatePlayer()}
              className="bg-blue-500 h-8 sm:h-10 rounded-lg text-white retro-text text-xs flex items-center justify-center"
            >
              ROTATE
            </button>
            <button 
              onClick={() => !gameOver && gameActive && movePlayer(1)}
              className="bg-blue-500 h-8 sm:h-10 rounded-lg text-white retro-text text-xs flex items-center justify-center"
            >
              &gt;
            </button>
          </div>
          
          {!gameActive && !showGameOverModal && !showLoveMessageModal && (
            <button 
              onClick={startGame}
              className="w-full bg-green-500 py-2 rounded-lg text-white retro-text text-xs sm:text-sm"
            >
              {gameOver ? 'PLAY AGAIN' : 'START GAME'}
            </button>
          )}
        </div>
        
        <Link href="/" className="block w-full bg-red-500 text-white font-bold py-2 sm:py-3 px-4 rounded-lg text-center hover:bg-red-600 transition-colors retro-button text-xs sm:text-base">
          KEMBALI
        </Link>
      </div>

      {/* Game Over Modal (Pop-up 1) */}
      {showGameOverModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80">
          <div className="retro-screen bg-black rounded-lg p-4 sm:p-6 max-w-[320px] sm:max-w-md w-full border-4 border-yellow-300 shadow-2xl">
            <h2 className="text-3xl sm:text-5xl font-bold text-center text-red-500 mb-6 sm:mb-10 retro-text animate-pulse tracking-widest">GAME OVER</h2>
            
            <div className="flex justify-center mt-6 sm:mt-10">
              <button 
                onClick={handleGameOverConfirm}
                className="bg-blue-500 px-6 sm:px-8 py-2 sm:py-3 rounded-lg text-white retro-text text-sm hover:bg-blue-600 transition-colors"
              >
                CONFIRM
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Love Message Modal (Pop-up 2) */}
      {showLoveMessageModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-80">
          <div className="retro-screen bg-black rounded-lg p-4 sm:p-6 max-w-[320px] sm:max-w-md w-full border-4 border-yellow-300 shadow-2xl">
            <h2 className="text-xl sm:text-2xl font-bold text-center text-yellow-300 mb-4 sm:mb-6 retro-text">INGET YA!</h2>
            
            <div className="text-green-400 text-center retro-text mb-6 sm:mb-8 space-y-3 sm:space-y-4 text-sm sm:text-base">
              <p>walaupun kamu kalah 3-2 dari aku!</p>
              <p></p>
              <p>tapi kamu selalu menang</p>
              <p></p>
              <p>kok di hati aku, HEHE ^_^</p>
              <p className="text-pink-400 text-xl sm:text-2xl mt-6 sm:mt-8">I LOVE YOU &lt;3</p>
            </div>
            
            <div className="flex justify-center mt-4 sm:mt-6">
              <button 
                onClick={closeLoveMessageModal}
                className="bg-blue-500 px-6 sm:px-8 py-2 sm:py-3 rounded-lg text-white retro-text text-sm hover:bg-blue-600 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 