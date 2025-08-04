import React from "react";

const Feed = ({onMeal, onTreat, onBack}) => {
    const handleMeal = () => {
        onMeal();
        onBack();
    }

    const handleTreat = () => {
        onTreat();
        onBack();
    }

    return (
        <>
            <h3>What do you want to do ?</h3>
            <button onClick={handleMeal}>🍛 Meal (+20 hunger)</button>
            <button onClick={handleTreat}>🍬 Treat (+10 hunger, +5 mood)</button>
            <br/>
            <button onClick={onBack}>↩️ Back</button>
        </>
    );
};

export default Feed;