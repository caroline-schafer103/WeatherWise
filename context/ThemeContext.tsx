"use client"
import { ThemeProvider } from "next-themes";
import { useEffect, useState, ReactNode } from "react";

interface ProvidersProps {
    children: ReactNode;
}

const Providers: React.FC<ProvidersProps> = ({ children }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return<>{children}</>
    }
    return (
        <ThemeProvider attribute='data-theme'>
            {children}
        </ThemeProvider>
    )
}

export default Providers;