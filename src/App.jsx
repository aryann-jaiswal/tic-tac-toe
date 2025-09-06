import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Square({value, onSquareClick, winningSquare}) {
  return <button className={(winningSquare) ? "winningSquare": "square"} onClick={onSquareClick}> {value} </button>
}

function Reset({onResetClick}) {
  return <button onClick={onResetClick}> Reset </button>
}

function Board({ xIsNext, squares, onPlay, currentMove}) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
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
    status = "Winner: " + calculateWinner(squares).winner
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O")
  }

  const nums = [0, 1, 2, 3, 4, 5, 6, 7, 8]
  const winnerInfo = calculateWinner(squares)
  return (
  <>
    <h1> Tic Tac Toe</h1>
    <h2> You are at move #{currentMove} </h2>
    <h2> {status} </h2>
    <div>
      {nums.map((item, index) => {
        const winningSquare = (winnerInfo) ? winnerInfo.winningLine.includes(item) : false;
        return (
          <>
            <Square key={index} value={squares[item]} onSquareClick={() => handleClick(item)} winningSquare={winningSquare} />
            {(index === 2 || index === 5) && <br />}
          </>
        );
      })}
    </div>
  </>
);
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [currentMove, setCurrentMove] = useState(0)
  const xIsNext = currentMove % 2 === 0
  const currentSquares = history[currentMove];
  const [isAscending, setIsAscending] = useState(true)
  
  function handlePlay(nextSquares) {
    const newHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(newHistory)
    setCurrentMove(newHistory.length - 1)
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove)
  }

  
  const moves = (isAscending) ? history.map((squares, move) => {
    let description
    if (move > 0) {
      description = "Go to move #" + move
    } else {
      description = "Go to the start"
    }

    return <li key={move}> 
      <button onClick={() => jumpTo(move)}> {description} </button>
    </li>;
  }) : history.map((squares, move) => {
    let description
    if (move > 0) {
      description = "Go to move #" + move
    } else {
      description = "Go to the start"
    }

    return <li key={move}> 
      <button onClick={() => jumpTo(move)}> {description} </button>
    </li>;
  }).reverse();  

  function handleReset() {
    jumpTo(0)
  }

  function handleReverse() {
    setIsAscending(!isAscending)
  }

  return (
    <div className="game">
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} currentMove={currentMove} ></Board>
      <br></br>

      <Reset onResetClick={handleReset}> </Reset>
      <ReverseMoves onReverseClick={handleReverse}> </ReverseMoves>
      <ul> {moves} </ul>
    </div>
  )
}

function ReverseMoves({onReverseClick}) {
  return <button onClick={onReverseClick}> Reverse Moves</button>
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
      return {
        winner: squares[a],
        winningLine: [a, b, c]
      };
    }
  }
  return null;
}

