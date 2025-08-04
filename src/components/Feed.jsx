import React from "react";
import {useState, useEffect} from "react";

const Feed = () => {
    const feedPet = () => {
        setHunger(prev => Math.min(prev + 20, 100));
    };

    const treatPet = () => {
        setHunger(prev => Math.min(prev + 10, 100));
        setMood(prev => Math.min(prev + 10, 100));
    };

    return (
        <div className="pet-container">
            <button onClick={feedPet}>Meal</button>
            <button onClick={treatPet}>Treat</button>
        </div>
    );
};

export default Feed;