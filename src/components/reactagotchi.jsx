import { useState, useEffect } from "react";
import MainScreen from "./MainScreen.jsx";
import Feed from "./Feed.jsx";
import Playtime from "./Playtime.jsx";

const Reactagotchi = () => {
    const [hunger, setHunger] = useState(100);
    const [mood, setMood] = useState(100);
    const [isFeeding, setIsFeeding] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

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

    const handleBackFromPlay = () => {
        setIsPlaying(false);
    };

    return (
        <div className="pet-container">
            {!isPlaying ? (
                <Playtime
                    onPlayResult={(change) =>
                        setMood((prev) => Math.min(Math.max(prev + change, 0), 100))
                    }
                    onBack={handleBackFromPlay}
                />
            ) : !isFeeding ? (
                <Feed onMeal={feedPet} onTreat={treatPet}/>
            ) : (
                <>
                    <MainScreen hunger={hunger} mood={mood} onFeed={feedClick}/>
                    <button onClick={() => setIsPlaying(true)}>🎲 Play</button>
                </>
            )}
        </div>
    );
};

export default Reactagotchi;