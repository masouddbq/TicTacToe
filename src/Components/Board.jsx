import React, { useState, useEffect } from "react";
import Square from "./Square";

const Board = () => {
  const squaresVal = Array(9).fill(null);
  const [squares, setSquares] = useState(squaresVal);
  const [isNext, setIsNext] = useState(true);
  const [status , setStatus] = useState(null)

  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];

      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }

    return null;
  }

  function handleClick(i) {
    if (squares[i] || status) return;
    let nextSqaure = squares.slice();
    nextSqaure[i] = !isNext ? "O" : "X";
    
    const winner = calculateWinner(nextSqaure)
    
    if(winner) {
    setSquares(nextSqaure);
    setStatus(`${winner} is WINNER`)
      return;
    }
    const end = nextSqaure.every(item => item !== null)

    if(end) setStatus('DRAW')
    

    setSquares(nextSqaure);
    setIsNext(!isNext)
  }

  function restart() { 
    setSquares(Array(9).fill(null))
    setStatus(null)
    setIsNext(isNext)
  }

  return (
    <div className="flex-col text-center">
      <h1 className="text-center text-2xl text-green-500">{status}</h1>
      <div className="flex">
        <Square squareHandler={() => handleClick(0)} value={squares[0]} />
        <Square squareHandler={() => handleClick(1)} value={squares[1]} />
        <Square squareHandler={() => handleClick(2)} value={squares[2]} />
      </div>
      <div className="flex -translate-y-1">
        <Square squareHandler={() => handleClick(3)} value={squares[3]} />
        <Square squareHandler={() => handleClick(4)} value={squares[4]} />
        <Square squareHandler={() => handleClick(5)} value={squares[5]} />
      </div>
      <div className="flex -translate-y-2">
        <Square squareHandler={() => handleClick(6)} value={squares[6]} />
        <Square squareHandler={() => handleClick(7)} value={squares[7]} />
        <Square squareHandler={() => handleClick(8)} value={squares[8]} />
      </div>
      <button onClick={restart} className="text-center border-2 border-gray-300 rounded-md p-2">Reset</button>
    </div>
  );
};

export default Board;
