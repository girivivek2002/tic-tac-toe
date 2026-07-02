import React, { useState } from 'react'
import "./TicTacToe.css"

const TicTacToe = () => {

    const [boxes, setBoxes] = useState(Array(9).fill(null))  // array of nine initialy fll with null
    const [isXtrue, setisXtrue] = useState(true)

    function checkwinner() {
        const winnerlogic = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];
        for (let logic of winnerlogic) {
            const [a, b, c] = logic;
            if (boxes[a] !== "" && boxes[a] === boxes[b] && boxes[a] === boxes[c])
                return boxes[a];
        }
        return false;
    }
const isWinner = checkwinner(boxes);
const isDraw = boxes.every(cell => cell !== null && !isWinner)


function AgainStart(){
    setBoxes(Array(9).fill(null))
    setisXtrue(true)
    alert("You clicked it")
}

    function handleclick(index) {
        if(boxes[index] || isWinner) return; // if winner declare then not go to the next move
        const copyboxes = [...boxes]
        copyboxes[index] = isXtrue ? "X" : "O"
        setBoxes(copyboxes)
        setisXtrue(!isXtrue)
    }
    return (
        <div className="tictac">
            <h1>Tic Tac Toe</h1>
           
            <div className="board">
                <div className="row1 row">
                    <div className="squares" onClick={() => { handleclick(0) }}>{boxes[0]}</div>  {/* // value taken from boxes array by index number */}
                    <div className="squares" onClick={() => { handleclick(1) }}>{boxes[1]}</div>
                    <div className="squares" onClick={() => { handleclick(2) }}>{boxes[2]}</div>
                </div>
                <div className="row2 row">
                    <div className="squares" onClick={() => { handleclick(3) }}>{boxes[3]}</div>
                    <div className="squares" onClick={() => { handleclick(4) }}>{boxes[4]}</div>
                    <div className="squares" onClick={() => { handleclick(5) }}>{boxes[5]}</div>
                </div>
                <div className="row3 row">
                    <div className="squares" onClick={() => { handleclick(6) }}>{boxes[6]}</div>
                    <div className="squares" onClick={() => { handleclick(7) }}>{boxes[7]}</div>
                    <div className="squares" onClick={() => { handleclick(8) }}>{boxes[8]}</div>
                </div>
            </div>
            <h1> {isWinner ? (<h2>Winner:{isWinner}</h2>):isDraw ? (<h2>It is a Draw</h2>):(<h2>Turn : {isXtrue ? "X" : "O"}</h2>)}</h1>
            <button className='button' onClick={AgainStart}> Try Again</button>
        </div>
    )
}

export default TicTacToe
