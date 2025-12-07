import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useData } from '../../context/DataContext';
import { Calendar, Trash2, Plus, Clock, Utensils, Moon, Activity, Camera, Sun } from 'lucide-react';

const iconMap = {
    Calendar, Utensils, Moon, Activity, Camera, Sun
};

const Activities = () => {
    const { activities, addActivity, deleteActivity } = useData();
    const [isAdding, setIsAdding] = useState(false);
    const [formData, setFormData] = useState({ time: '', title: '', type: 'Activity', desc: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        addActivity(formData);
        setIsAdding(false);
        setFormData({ time: '', title: '', type: 'Activity', desc: '' });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-display font-bold text-gray-900">Daily Activities</h2>
                <Button onClick={() => setIsAdding(!isAdding)}>
                    {isAdding ? 'Cancel' : <><Plus size={20} className="mr-2" /> Add Activity</>}
                </Button>
            </div>

            {/* Add Activity Form */}
            {isAdding && (
                <Card className="p-6 bg-primary-50 border border-primary-100 animate-in fade-in slide-in-from-top-4">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-gray-700">Time</label>
                            <input required type="text" placeholder="e.g. 10:00 AM" className="w-full px-4 py-2 rounded-xl border-none"
                                value={formData.time} onChange={e => setFormData({ ...formData, time: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-gray-700">Title</label>
                            <input required type="text" placeholder="Activity Name" className="w-full px-4 py-2 rounded-xl border-none"
                                value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-gray-700">Icon Type</label>
                            <select className="w-full px-4 py-2 rounded-xl border-none"
                                value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
                                {Object.keys(iconMap).map(key => <option key={key} value={key}>{key}</option>)}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-gray-700">Description</label>
                            <input required type="text" placeholder="Details..." className="w-full px-4 py-2 rounded-xl border-none"
                                value={formData.desc} onChange={e => setFormData({ ...formData, desc: e.target.value })} />
                        </div>
                        <div className="md:col-span-2 text-right">
                            <Button type="submit" size="sm">Save Activity</Button>
                        </div>
                    </form>
                </Card>
            )}

            {/* Activities List */}
            <div className="grid grid-cols-1 gap-4">
                {activities.map((item) => {
                    const Icon = iconMap[item.type] || Activity;
                    return (
                        <Card key={item.id} className="p-4 flex flex-col md:flex-row items-center gap-4 hover:shadow-md transition-shadow group relative">
                            <button
                                onClick={() => deleteActivity(item.id)}
                                className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                title="Delete Activity"
                            >
                                <Trash2 size={18} />
                            </button>

                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Icon size={24} />
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded-lg mb-1 inline-block">{item.time}</span>
                                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                                <p className="text-gray-500 text-sm">{item.desc}</p>
                            </div>
                        </Card>
                    );
                })}

                {activities.length === 0 && (
                    <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                        No activities scheduled for today.
                    </div>
                )}
            </div>
        </div>
    );
};

export default Activities;
