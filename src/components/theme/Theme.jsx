import { useEffect, useState } from "react";
import './theme.css'

const Theme = () => {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        document.body.setAttribute("theme-switch", theme);
    }, [theme])

    const swithTheme = () => {
        setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"))
    };
    return (
        <button onClick={swithTheme} className='toggle-btn'>
            {theme === "light" ? "🌙" : "🔆"}
        </button>
    )
}

export default Theme
