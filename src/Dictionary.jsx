import React from "react";
import { useState } from "react";

export default function Dictionary(){
    
const [store, setStore] = useState("");
const [open, setOpen] = useState(false);
const [meaning, setMeaning] = useState("");

const dictionary = [

    { word: "React", meaning: "A JavaScript library for building user interfaces." },

    { word: "Component", meaning: "A reusable building block in React." },

    { word: "State", meaning: "An object that stores data for a component." }

]

const handleSubmit = () => {
    const values = dictionary.filter((item) => item.word && item.word.toLowerCase() === store.toLowerCase() 
    );
    if(values.length > 0){
        setOpen(true);
        setMeaning(values[0].meaning);
    }
    else{
        setOpen(true);
        setMeaning("Word not found in the dictionary.");
    }
}

    return (
        <>
        <h1>Dictionary App</h1>
        <input type="text" value = {store} onChange={(e) => setStore(e.target.value)}/>
        <button type="submit" onClick={handleSubmit}>Search</button>
        <h3>Definition:</h3>
        {open && <p>{meaning}</p>}
        </>
    )
}