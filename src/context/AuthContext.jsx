import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Navigate handles redirection after login/logout, but we can't use it directly inside the Provider 
    // if the Provider is wrapped by Router in App.jsx. 
    // We'll manage navigation in the Login component or via a wrapper if needed.
    // Ideally, AuthProvider is inside Router.

    useEffect(() => {
        // Check localStorage for persisted session
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        return new Promise((resolve, reject) => {
            // Improve Mock Authentication Logic
            setTimeout(() => {
                if (email === 'admin@sunnyday.com' && password === 'admin123') {
                    const userData = { id: 1, name: 'Admin Staff', email, role: 'admin' };
                    setUser(userData);
                    localStorage.setItem('user', JSON.stringify(userData));
                    resolve(userData);
                } else if (email === 'parent@sunnyday.com' && password === 'parent123') {
                    const userData = { id: 2, name: 'Jane Doe', email, role: 'user', childName: 'Leo' };
                    setUser(userData);
                    localStorage.setItem('user', JSON.stringify(userData));
                    resolve(userData);
                } else {
                    reject('Invalid email or password');
                }
            }, 1000);
        });
    };

    const signup = (name, email, password, childName, childAge) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const userData = {
                    id: Math.random(),
                    name,
                    email,
                    role: 'user',
                    childName: childName || 'Your Child',
                    childAge: childAge || '3'
                };
                setUser(userData);
                localStorage.setItem('user', JSON.stringify(userData));
                resolve(userData);
            }, 1000);
        })
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
