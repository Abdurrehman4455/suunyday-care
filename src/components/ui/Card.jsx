import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = false, ...props }) => {
    return (
        <motion.div
            whileHover={hoverEffect ? { y: -5 } : {}}
            className={`bg-white rounded-3xl p-6 shadow-xl shadow-gray-100 border border-gray-100 ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
