import React, {useState} from "react";

const Playtime = ({onPlayResult, onBack}) => {
    const [gameResult, setGameResult] = useState(null);
    const [userChoice, setUserChoice] = useState(null);
    const [feedback, setFeedback] = useState("");

    const handleChoice = (choice) => {
        const randomChoice = Math.random() < 0.5 ? "right" : "left";
        setUserChoice(choice);
        setGameResult(randomChoice);

        const moodChange = randomChoice === choice ? 2.5 : -0.5;
        onPlayResult(randomChoice);

        if (randomChoice === choice) {
            setFeedback("Congrats, Reactagotchi is happy ! (Mood : +2.5)")
        } else {
            setFeedback("Oops ... Reactagotchi is confused... Try again. (Mood : -0.5)")
        };
    };

    return (
        <div className="pet-container">
            <h3>It's Playtime !</h3>
            <p>Guess the direction of your Reactagotchi :</p>
            <button onClick={() => handleChoice("left")}>👈 Left</button>
            <button onClick={() => handleChoice("right")}>👉 Right</button>
            <br/>
            <button onClick={onBack}>↩️ Back</button>

            {gameResult && (
                <div>
                    <p>You selected: <b>{userChoice}</b></p>
                    <p>Reactagotchi selected: <b>{gameResult}</b></p>
                    <p>{feedback}</p>
                </div>
            )}
        </div>
    );
};

export default Playtime;