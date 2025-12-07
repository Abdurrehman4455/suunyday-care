import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import { Clock, Calendar, Activity, Star } from 'lucide-react';

const UserDashboard = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-6">
            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-primary-400 to-primary-500 rounded-3xl p-8 text-white shadow-xl shadow-primary-200">
                <h2 className="text-3xl font-display font-bold mb-2">Hello, {user?.name}!</h2>
                <p className="opacity-90">Here's what {user?.childName || 'your child'} is up to today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 border-none hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-4 text-secondary-500 font-bold">
                        <Clock size={20} />
                        <span>Checked In</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">8:30 AM</p>
                    <p className="text-sm text-gray-400 mt-1">On time</p>
                </Card>

                <Card className="p-6 border-none hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-4 text-green-500 font-bold">
                        <Activity size={20} />
                        <span>Mood</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">Happy</p>
                    <p className="text-sm text-gray-400 mt-1">Playing with blocks</p>
                </Card>

                <Card className="p-6 border-none hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-4 text-pink-500 font-bold">
                        <Star size={20} />
                        <span>Activity</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">Art</p>
                    <p className="text-sm text-gray-400 mt-1">Finger painting</p>
                </Card>
            </div>

            <h3 className="font-display font-bold text-xl text-gray-900">Latest Photo</h3>
            <div className="w-full h-64 bg-gray-200 rounded-3xl flex items-center justify-center text-gray-400">
                Photo Placeholder
            </div>
        </div>
    );
};

export default UserDashboard;
