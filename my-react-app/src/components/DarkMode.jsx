import React, { useState } from "react";
 
export default function DarkMode (){
    const [darkMode, setDarkMode] = useState(false);
    const toggleTheme = () => setDarkMode(!darkMode);
    return (
        <button onClick={toggleTheme}>
            {darkMode ? "Light" : "Dark"} Mode
        </button>
    )
}