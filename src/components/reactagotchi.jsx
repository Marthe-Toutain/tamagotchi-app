import { useState, useEffect } from "react";
import MainScreen from "./MainScreen.jsx";
import Feed from "./Feed.jsx";
import Playtime from "./Playtime.jsx";

//States
const Reactagotchi = () => {
    const [hunger, setHunger] = useState(100);
    const [mood, setMood] = useState(100);
    const [screen, setScreen] = useState("main");

    // Timer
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

    //Actions
    const feedPet = () => {
        setHunger(prev => Math.min(prev + 20, 100));
        setScreen("main");
    };

    const treatPet = () => {
        setHunger(prev => Math.min(prev + 10, 100));
        setMood(prev => Math.min(prev + 5, 100));
        setScreen("main");
    };

    const handlePlayResult = (change) => {
        setMood((prev) => Math.min(Math.max(prev + change, 0), 100));
    };

    //Build
    return (
        <div className="pet-container">
            {screen === "main" && (
                <>
                    <MainScreen
                        hunger={hunger}
                        mood={mood}
                        onFeed={() => setScreen("feed")}
                    />
                    <button onClick={() => setScreen("playtime")}>🎲 Play</button>
                </>
            )}

            {screen === "feed" && (
                <Feed
                    onMeal={feedPet}
                    onTreat={treatPet}
                    onBack={() => setScreen("main")}/>
            )}

            {screen === "playtime" && (
                <Playtime
                    onPlayResult={handlePlayResult}
                    onBack={() => setScreen("main")}
                />
            )}
        </div>
    );
};

export default Reactagotchi;