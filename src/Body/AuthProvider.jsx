import React, { createContext, useEffect, useRef, useState } from 'react'

export const AuthContext = createContext();

export default function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    // const username=useRef(null);
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));
    }, []);
    const [isLoggedIn,setIsLoggedIn] = useState(false);
    const login = (username,password) => {
        if (username === "karthi" && password === "1234") {
            const loggedUser = { username };
            setUser(loggedUser);
            setIsLoggedIn(true);
            localStorage.setItem("user", JSON.stringify(loggedUser));
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
      
        localStorage.removeItem("user");
    }

    return (
        // <div>AuthContext</div>
        <AuthContext.Provider value={{ user, login, logout,isLoggedIn,setIsLoggedIn }}>
            {children}
        </AuthContext.Provider>
    )
}
