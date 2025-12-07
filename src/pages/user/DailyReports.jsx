import React from 'react';
import Card from '../../components/ui/Card';
import { Calendar, Utensils, Moon, Activity, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

const iconMap = {
    Calendar, Utensils, Moon, Activity, Camera
};

const DailyReports = () => {
    const { user } = useAuth();
    const { activities } = useData();
    const childName = user?.childName || 'Your child';
    const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div>
                    <h2 className="text-2xl font-display font-bold text-gray-900">Today's Report</h2>
                    <p className="text-gray-500">{date}</p>
                </div>
                <div className="bg-primary-50 px-4 py-2 rounded-xl text-primary-700 font-bold">
                    {childName}'s Day
                </div>
            </div>

            <div className="relative border-l-4 border-gray-100 ml-6 space-y-12">
                {activities.map((item, i) => {
                    const Icon = iconMap[item.type] || Activity;
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="relative pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className={`absolute -left-[1.35rem] top-0 w-10 h-10 rounded-full border-4 border-white bg-blue-100 text-blue-600 flex items-center justify-center shadow-md`}>
                                <Icon size={16} />
                            </div>

                            <Card className="p-6 border-none hover:shadow-lg transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                                    <span className="text-sm font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">{item.time}</span>
                                </div>
                                <p className="text-gray-600 mb-4">{item.desc}</p>
                                {item.image && (
                                    <div className="w-full h-48 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
                                        Photo of Art Project
                                    </div>
                                )}
                            </Card>
                        </motion.div>
                    );
                })}

                {activities.length === 0 && (
                    <div className="py-12 bg-gray-50 rounded-3xl text-center text-gray-400 border-2 border-dashed border-gray-200">
                        <p>No activities posted for today yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DailyReports;
