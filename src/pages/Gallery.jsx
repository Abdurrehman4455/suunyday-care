import React from 'react';
import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';

const Gallery = () => {
    const images = [
        { color: 'bg-red-200', size: 'h-64', caption: 'Art Class Fun' },
        { color: 'bg-blue-200', size: 'h-96', caption: 'Outdoor Play' },
        { color: 'bg-green-200', size: 'h-64', caption: 'Science Experiments' },
        { color: 'bg-yellow-200', size: 'h-80', caption: 'Story Time' },
        { color: 'bg-purple-200', size: 'h-64', caption: 'Music & Dance' },
        { color: 'bg-pink-200', size: 'h-64', caption: 'Nap Time' },
        { color: 'bg-indigo-200', size: 'h-80', caption: 'Group Activities' },
        { color: 'bg-orange-200', size: 'h-64', caption: 'Healthy Lunch' },
        { color: 'bg-teal-200', size: 'h-72', caption: 'Field Trips' },
        { color: 'bg-lime-200', size: 'h-64', caption: 'Gardening' },
        { color: 'bg-cyan-200', size: 'h-80', caption: 'Water Play' },
    ];

    return (
        <div className="bg-white min-h-screen">
            <PageHeader
                title="Our Moments"
                subtitle="Capturing the joy, learning, and wonder of every day."
                color="bg-gradient-to-r from-orange-100 to-yellow-100"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                    {images.map((img, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "100px" }}
                            whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
                            className="break-inside-avoid rounded-[2rem] overflow-hidden cursor-zoom-in group relative shadow-lg"
                        >
                            <div className={`w-full ${img.size} ${img.color} flex items-center justify-center text-gray-500`}>
                                {/* In a real app, <img> would go here */}
                                <span className="font-bold opacity-30 text-2xl">Photo {i + 1}</span>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                <span className="text-white font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">{img.caption}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
