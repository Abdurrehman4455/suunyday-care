import React from 'react';
import { motion } from 'framer-motion';

const variants = {
    primary: 'bg-gradient-to-r from-primary-400 to-primary-500 hover:from-primary-500 hover:to-primary-600 text-gray-900 border-b-4 border-primary-700 active:border-b-0 active:translate-y-1 shadow-lg shadow-primary-200/50',
    secondary: 'bg-gradient-to-r from-secondary-400 to-secondary-500 hover:from-secondary-500 hover:to-secondary-600 text-white border-b-4 border-secondary-700 active:border-b-0 active:translate-y-1 shadow-lg shadow-secondary-200/50',
    outline: 'bg-white border-2 border-gray-200 hover:border-primary-400 text-gray-700 hover:text-primary-600 hover:bg-primary-50',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700',
    danger: 'bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white border-b-4 border-red-700 active:border-b-0 active:translate-y-1 shadow-lg shadow-red-200/50',
};

const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-bold',
};

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className={`font-display font-bold rounded-2xl transition-all duration-200 flex items-center gap-2 justify-center ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
