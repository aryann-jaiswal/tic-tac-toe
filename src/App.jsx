import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Square({value, onSquareClick}) {
  return <button className="square" onClick={onSquareClick}> {value} </button>
}

function Reset({onResetClick}) {
  return <button onClick={onResetClick}> Reset </button>
}

function Board({ xIsNext, squares, onPlay}) {
  function handleClick(i) {
    if (squares[i] == "X" || squares[i] == "O" || calculateWinner(squares)) {
      return
    }

    const nextSquares = squares.slice()
    if (xIsNext) {
      nextSquares[i] = "X"
    } else {
      nextSquares[i] = "O"
    }

    onPlay(nextSquares)
  }
  
  let status
  if (calculateWinner(squares)) {
    status = "Winner: " + calculateWinner(squares)
  } else {
    status = "Next player: " + (xIsNext ? "X": "O")
  }

  return (
  <>
    <h1> Tic Tac Toe</h1>
    <h2> {status} </h2>
    <div className='board-row'> 
      <Square value={squares[0]} onSquareClick={() => handleClick(0)}> </Square>
      <Square value={squares[1]} onSquareClick={() => handleClick(1)}> </Square>
      <Square value={squares[2]} onSquareClick={() => handleClick(2)}> </Square>
    </div>

    <div className='board-row'> 
      <Square value={squares[3]} onSquareClick={() => handleClick(3)}> </Square>
      <Square value={squares[4]} onSquareClick={() => handleClick(4)}> </Square>
      <Square value={squares[5]} onSquareClick={() => handleClick(5)}> </Square>
    </div>

    <div className='board-row'> 
      <Square value={squares[6]} onSquareClick={() => handleClick(6)}> </Square>
      <Square value={squares[7]} onSquareClick={() => handleClick(7)}> </Square>
      <Square value={squares[8]} onSquareClick={() => handleClick(8)}> </Square>
    </div>
  </>
);
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove];
  
  function handlePlay(nextSquares) {
    const newHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(newHistory)
    setCurrentMove(newHistory.length - 1)
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove)
  }

  const moves = history.map((squares ,move) => {
    let desrciption
    if (move > 0) {
      desrciption = "Go to move #" + move
    } else {
      desrciption = "Go to the start"
    }

    return <li key={move}> 
      <button onClick={() => jumpTo(move)}> {desrciption} </button>
    </li>;
  });  


  function handleReset() {
    jumpTo(0)
  }

  return (
    <div className="game">
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}></Board>
      <br></br>
      <Reset onResetClick={handleReset}> </Reset>
      <ul> {moves} </ul>
    </div>
  )
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}