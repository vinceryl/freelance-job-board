import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; // We need to install this package

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Will hold decoded user info like { userId, userType }
    const [token, setToken] = useState(localStorage.getItem('token'));

    useEffect(() => {
        // This effect runs when the component loads or when the token changes
        if (token) {
            try {
                const decodedUser = jwtDecode(token);
                setUser(decodedUser);
                localStorage.setItem('token', token);
            } catch (e) {
                // If token is invalid
                setUser(null);
                localStorage.removeItem('token');
            }
        } else {
            setUser(null);
            localStorage.removeItem('token');
        }
    }, [token]);

    const login = (newToken) => {
        setToken(newToken);
    };

    const logout = () => {
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};