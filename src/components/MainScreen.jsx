import React from "react";

const MainScreen = ({hunger, mood, onFeed}) => {
    return (
        <div className="pet-container">
            <h2>My Reactagotchi</h2>
            <p>Hunger : {hunger}%</p>
            <p>Happy : {mood}%</p>

            <button onClick={onFeed}>🍗 Feed</button>
        </div>
    );
};

export default MainScreen;