import React, { useState, useEffect } from 'react'

export default function Timer({ gameWon }) {
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        let intervalId
        
        // Only run the timer if the game is still active
        if (!gameWon) {
            intervalId = setInterval(() => {
                setSeconds(prevSeconds => prevSeconds + 1)
            }, 1000)
        } else {
            // Stop the timer when game is won
            clearInterval(intervalId)
        }

        // Cleanup: stops the timer when component unmounts 
        // or before the next effect run
        return () => clearInterval(intervalId)
    }, [gameWon])

    // Formatting logic
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    const displayTime = `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`

    return (
        <div className="timer-container">
            <p className="timer-text">⏱️ Time: {displayTime}</p>
        </div>
    )
}