import { useState, useEffect } from "react";
import MainScreen from "./MainScreen.jsx";
import Feed from "./Feed.jsx";

const Reactagotchi = () => {
    const [hunger, setHunger] = useState(100);
    const [mood, setMood] = useState(100);
    const [isFeeding, setIsFeeding] = useState(false);

    useEffect(() => {
        const hungerInterval = setInterval(() => {
            setHunger(prev => Math.max(prev - 10, 0));
        }, 10000);

        return () => clearInterval(hungerInterval);
    }, []);

    useEffect(() => {
        const moodInterval = setInterval(() => {
            setMood(prev => Math.max(prev - 5, 0));
        }, 10000);

        return () => clearInterval(moodInterval);
    }, []);

    const feedClick = () => {
        setIsFeeding(true);
    };

    const feedPet = () => {
        setHunger(prev => Math.min(prev + 20, 100));
        setIsFeeding(false);
    };

    const treatPet = () => {
        setHunger(prev => Math.min(prev + 10, 100));
        setMood(prev => Math.min(prev + 5, 100));
        setIsFeeding(false);
    };

    return (
        <div className="pet-container">
            {!isFeeding ? (
                <MainScreen hunger={hunger} mood={mood} onFeed={feedClick}/>
            ) : (
                <Feed onMeal={feetPet} onTreat={treatPet}/>
            )}
        </div>
    );
};

export default Reactagotchi;