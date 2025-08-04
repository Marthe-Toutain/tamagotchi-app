import { useState, useEffect } from "react";
import Feed from "Feed.jsx";

const Reactagotchi = () => {
    const [hunger, setHunger] = useState(100);
    const [mood, setMood] = useState(100);

    useEffect(() => {
        const interval = setInterval(() => {
            setHunger(prev => Math.max(prev - 10, 0));
            setMood(prev => Math.max(prev - 5, 0));
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="pet-container">
            <h2>Your Reactagotchi</h2>
            <p>Hunger : {hunger}%</p>
            <p>Happy : {mood}%</p>

            <button onClick={Feed}>🍗 Feed</button>
        </div>
    );
};

export default Reactagotchi;