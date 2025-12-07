import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, User, LogOut } from 'lucide-react';
import Button from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        setIsOpen(false);
        navigate('/');
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Programs', path: '/programs' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
            <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm rounded-full mt-2 mx-4 border border-white/20' : ''}`}>
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <NavLink to="/" className="flex items-center gap-2 group">
                        <div className="p-2 bg-gradient-to-br from-primary-400 to-primary-500 rounded-full text-white shadow-lg shadow-primary-200 group-hover:rotate-12 transition-transform duration-300">
                            <Sun size={24} className="text-white fill-white" />
                        </div>
                        <span className="font-display font-bold text-2xl text-gray-800 tracking-tight group-hover:text-primary-600 transition-colors">
                            Sunny<span className="text-primary-500">Day</span>
                        </span>
                    </NavLink>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-1 bg-gray-50/50 p-1 rounded-full border border-gray-100">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${isActive
                                            ? 'bg-white text-primary-600 shadow-sm font-bold'
                                            : 'text-gray-500 hover:text-primary-500 hover:bg-gray-100/50'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            {user ? (
                                <>
                                    <NavLink to={user.role === 'admin' ? '/admin' : '/dashboard'}>
                                        <Button size="sm" variant="outline" className="gap-2">
                                            <User size={16} /> My Dashboard
                                        </Button>
                                    </NavLink>
                                    <Button size="sm" variant="ghost" onClick={handleLogout} className="text-red-500 px-3 hover:bg-red-50 hover:text-red-600">
                                        <LogOut size={18} />
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <NavLink to="/login">
                                        <Button size="sm" variant="ghost" className="text-gray-600 hover:text-primary-600">Log In</Button>
                                    </NavLink>
                                    <NavLink to="/signup">
                                        <Button size="sm" variant="secondary" className="shadow-lg shadow-secondary-200">Sign Up</Button>
                                    </NavLink>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-primary-600 p-2"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 overflow-hidden fixed top-20 left-0 right-0 shadow-xl z-40"
                    >
                        <div className="px-6 py-6 space-y-4">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `block px-4 py-3 rounded-xl text-lg font-medium transition-colors ${isActive
                                            ? 'bg-primary-50 text-primary-600'
                                            : 'text-gray-600 hover:bg-gray-50'
                                        }`
                                    }
                                >
                                    {link.name}
                                </NavLink>
                            ))}
                            <div className="pt-4 border-t border-gray-100 space-y-3">
                                {user ? (
                                    <>
                                        <NavLink to={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setIsOpen(false)}>
                                            <Button className="w-full justify-center" variant="secondary" size="lg">My Dashboard</Button>
                                        </NavLink>
                                        <Button onClick={handleLogout} className="w-full justify-center text-red-500" variant="ghost" size="lg">Log Out</Button>
                                    </>
                                ) : (
                                    <>
                                        <NavLink to="/login" onClick={() => setIsOpen(false)}>
                                            <Button className="w-full justify-center" variant="ghost" size="lg">Log In</Button>
                                        </NavLink>
                                        <NavLink to="/signup" onClick={() => setIsOpen(false)}>
                                            <Button className="w-full justify-center" variant="secondary" size="lg">Sign Up</Button>
                                        </NavLink>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
