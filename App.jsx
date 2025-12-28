import { useState, useRef, useEffect } from "react"
import Die from "./Die"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"
import Timer from "./Timer"

export default function App() {
    const [dice, setDice] = useState(() => generateAllNewDice())
    const [gameId, setGameId] = useState(nanoid()) // Used to reset the timer
    const buttonRef = useRef(null)

    function generateAllNewDice() {
        return new Array(15)
            .fill(0)
            .map(() => ({
                value: Math.ceil(Math.random() * 7),
                isHeld: false,
                id: nanoid()
            }))
    }

    const gameWon = dice.every(die => die.isHeld) &&
        dice.every(die => die.value === dice[0].value)

    useEffect(() => {
        if (gameWon) {
            buttonRef.current.focus()
        }
    }, [gameWon])

    function rollDice() {
        if (!gameWon) {
            setDice(oldDice => oldDice.map(die =>
                die.isHeld ?
                    die :
                    { ...die, value: Math.ceil(Math.random() * 7) }
            ))
        } else {
            // NEW GAME LOGIC
            setDice(generateAllNewDice())
            setGameId(nanoid()) // Changing the key resets the Timer component
        }
    }

    function hold(id) {
        if (!gameWon) { // Prevent clicking dice after winning
            setDice(oldDice => oldDice.map(die =>
                die.id === id ?
                    { ...die, isHeld: !die.isHeld } :
                    die
            ))
        }
    }

    const diceElements = dice.map(dieObj => (
        <Die
            key={dieObj.id}
            value={dieObj.value}
            isHeld={dieObj.isHeld}
            hold={() => hold(dieObj.id)}
        />
    ))

    return (
        <main>
            {gameWon && <Confetti />}
            
            {/* The 'key' prop is the magic that resets the timer automatically */}
            <Timer key={gameId} gameWon={gameWon} />

            <div aria-live="polite" className="sr-only">
                {gameWon && <p>Congratulations! You won! Press "New Game" to start again.</p>}
            </div>

            <h1 className="title">Tenzies</h1>
            <p className="instructions">
                Roll until all dice are the same. Click each die to freeze it 
                at its current value between rolls.
            </p>

            <div className="dice-container">
                {diceElements}
            </div>

            <button 
                ref={buttonRef} 
                className="roll-dice" 
                onClick={rollDice}
            >
                {gameWon ? "New Game" : "Roll"}
            </button>
        </main>
    )
}