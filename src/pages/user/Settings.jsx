import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

import { useAuth } from '../../context/AuthContext';

const Settings = () => {
    const { user } = useAuth();
    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-2xl font-display font-bold text-gray-900">Profile Settings</h2>

            <Card className="p-8 space-y-6">
                <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Full Name</label>
                        <input type="text" defaultValue={user?.name || ''} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Email Address</label>
                        <input type="email" defaultValue={user?.email || ''} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Phone Number</label>
                        <input type="tel" defaultValue="(555) 987-6543" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all" />
                    </div>
                </div>
                <div className="pt-4 text-right">
                    <Button>Save Changes</Button>
                </div>
            </Card>

            <Card className="p-8 space-y-6">
                <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-4">Child Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Child's Name</label>
                        <input type="text" defaultValue={user?.childName || ''} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Age</label>
                        <input type="number" defaultValue={user?.childAge || ''} className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-bold text-gray-700">Allergies / Medical Notes</label>
                        <textarea rows={3} defaultValue="None" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all" />
                    </div>
                </div>
                <div className="pt-4 text-right">
                    <Button variant="secondary">Update Info</Button>
                </div>
            </Card>
        </div>
    );
};

export default Settings;
