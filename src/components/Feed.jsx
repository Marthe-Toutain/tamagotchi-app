import React from "react";

const Feed = ({onMeal, onTreat}) => {
    return (
        <>
            <h3>What do you want to do ?</h3>
            <button onClick={onMeal}>🍛 Meal (+20 hunger)</button>
            <button onClick={onTreat}>🍬 Treat (+10 hunger, +5 mood)</button>
        </>
    );
};

export default Feed;