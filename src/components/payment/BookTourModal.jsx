import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, User, Mail, Phone, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';

const BookTourModal = ({ isOpen, onClose, onBook }) => {
    const [formData, setFormData] = useState({ parentName: '', email: '', phone: '', date: '', time: '' });
    const [isSuccess, setIsSuccess] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onBook(formData);
        setIsSuccess(true);
        setTimeout(() => {
            setIsSuccess(false);
            setFormData({ parentName: '', email: '', phone: '', date: '', time: '' });
            onClose();
        }, 2000);
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden relative"
                >
                    <div className="bg-gray-50 p-6 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="text-xl font-display font-bold text-gray-900">Schedule a Tour</h3>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                    </div>

                    <div className="p-8">
                        {isSuccess ? (
                            <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                                    <CheckCircle size={40} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Tour Scheduled!</h3>
                                <p className="text-gray-500">We look forward to showing you around.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700">Your Name</label>
                                    <div className="relative">
                                        <input required type="text" className="pl-10 input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                            value={formData.parentName} onChange={e => setFormData({ ...formData, parentName: e.target.value })} placeholder="John Doe" />
                                        <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                                    <div className="relative">
                                        <input required type="email" className="pl-10 input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                            value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="john@example.com" />
                                        <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700">Phone Number</label>
                                    <div className="relative">
                                        <input required type="tel" className="pl-10 input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                            value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} placeholder="(555) 123-4567" />
                                        <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-700">Date</label>
                                        <div className="relative">
                                            <input required type="date" className="pl-10 input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                                value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                                            <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-700">Time</label>
                                        <div className="relative">
                                            <input required type="time" className="pl-10 input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                                value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
                                            <Clock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                        </div>
                                    </div>
                                </div>
                                <Button type="submit" size="lg" className="w-full justify-center mt-4">Confirm Booking</Button>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default BookTourModal;
