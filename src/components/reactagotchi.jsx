import { useState, useEffect } from "react";

const Reactagotchi = () => {
    const [hunger, setHunger] = useState(100);

    useEffect(() => {
        const interval = setInterval(() => {
            setHunger(prev => Math.max(prev - 10, 0));
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const feedPet = () => {
        setHunger(prev => Math.min(prev + 20, 100));
    };

    return (
        <div className="pet-container">
            <h2>Your Reactagotchi</h2>
            <p>Hunger : {hunger}%</p>

            <button onClick={feedPet}>🍗 Feed</button>
        </div>
    );
};

export default Reactagotchi;