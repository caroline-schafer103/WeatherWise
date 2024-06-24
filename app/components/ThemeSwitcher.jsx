import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

const ThemeSwitcher = () => {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme('light');

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const handleTheme = (event) => {
        setTheme(event.target.value);
        console.log(theme);
    }

    return (
        <div>
            <label>
                <input 
                    type="radio" 
                    value="light" 
                    checked={theme === 'light'} 
                    onChange={handleTheme}
                />
                Light
            </label>

            <label>
                <input 
                    type="radio" 
                    value="dark" 
                    checked={theme === 'dark'} 
                    onChange={handleTheme}
                />
                Dark
            </label>
        </div>
    );
};

export default ThemeSwitcher;