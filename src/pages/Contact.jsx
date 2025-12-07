import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PageHeader from '../components/ui/PageHeader';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';

const Contact = () => {
    const { addMessage } = useData();
    const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        addMessage(formData);
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <div className="min-h-screen bg-white">
            <PageHeader
                title="Get in Touch"
                subtitle="We're here to answer your questions and welcome you to our family."
                color="bg-gradient-to-r from-purple-50 to-pink-50"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-10"
                    >
                        <div>
                            <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">Contact Information</h2>
                            <p className="text-gray-500 text-lg mb-8">
                                Feel free to reach out to us via phone or email, or visit us directly at our campus.
                            </p>
                        </div>

                        <div className="grid gap-6">
                            {[
                                { icon: Phone, title: 'Call Us', content: '(555) 123-4567', sub: 'Mon-Fri from 8am to 6pm.', color: 'bg-blue-50 text-blue-600' },
                                { icon: Mail, title: 'Email Us', content: 'hello@sunnyday.com', sub: 'We aim to reply within 24 hours.', color: 'bg-green-50 text-green-600' },
                                { icon: MapPin, title: 'Visit Us', content: '123 Sunshine Avenue, Happy Valley, CA', sub: 'Parking available on-site.', color: 'bg-orange-50 text-orange-600' },
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6 items-start p-6 rounded-3xl bg-gray-50 hover:bg-white border boundary-transparent hover:border-gray-200 hover:shadow-xl transition-all duration-300 group">
                                    <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform`}>
                                        <item.icon size={26} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-xl text-gray-900 mb-1">{item.title}</h3>
                                        <p className="text-gray-900 font-medium mb-1">{item.content}</p>
                                        <p className="text-gray-400 text-sm">{item.sub}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-8 bg-secondary-900 rounded-[2rem] text-white relative overflow-hidden shadow-2xl shadow-secondary-200">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                                <Clock size={20} /> Tour Hours
                            </h3>
                            <p className="text-secondary-100 leading-relaxed mb-6">
                                We invite parents to tour our facility during designated hours to minimize disruption to our children's routine.
                            </p>
                            <div className="inline-block px-4 py-2 bg-white/20 rounded-xl font-bold backdrop-blur-md">
                                Mon - Fri: 9:00 AM - 11:00 AM
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Card className="p-8 md:p-12 shadow-2xl shadow-gray-200/50 border-gray-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-primary-100 text-primary-600 rounded-xl">
                                    <MessageSquare size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900">Send a Message</h2>
                            </div>

                            {submitted ? (
                                <div className="bg-green-50 text-green-700 p-6 rounded-2xl text-center border border-green-200">
                                    <h3 className="font-bold text-xl mb-2">Message Sent!</h3>
                                    <p>Thank you for reaching out. We will get back to you shortly.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 ml-1">Your Name</label>
                                            <input
                                                type="text"
                                                className="w-full px-5 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                                placeholder="John Doe"
                                                required
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                                            <input
                                                type="email"
                                                className="w-full px-5 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400"
                                                placeholder="john@example.com"
                                                required
                                                value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 ml-1">Subject</label>
                                        <div className="relative">
                                            <select
                                                className="w-full px-5 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all font-medium text-gray-900 appearance-none cursor-pointer"
                                                value={formData.subject}
                                                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                            >
                                                <option>General Inquiry</option>
                                                <option>Enrollment Questions</option>
                                                <option>Schedule a Tour</option>
                                                <option>Career Opportunities</option>
                                            </select>
                                            <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                                        <textarea
                                            rows={5}
                                            className="w-full px-5 py-4 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all font-medium text-gray-900 placeholder:text-gray-400 resize-none"
                                            placeholder="How can we help you today?"
                                            required
                                            value={formData.message}
                                            onChange={e => setFormData({ ...formData, message: e.target.value })}
                                        ></textarea>
                                    </div>

                                    <Button type="submit" size="lg" className="w-full justify-center shadow-xl shadow-primary-200 py-4 text-lg">
                                        Send Message <Send size={20} className="ml-2" />
                                    </Button>
                                </form>
                            )}
                        </Card>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
