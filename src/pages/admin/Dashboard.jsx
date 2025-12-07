import React from 'react';
import Card from '../../components/ui/Card';
import { Users, FileText, TrendingUp, AlertCircle, Trash2, CheckCircle } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Button from '../../components/ui/Button';

const AdminDashboard = () => {
    const { students, applications, messages, approveApplication, deleteApplication } = useData();

    // Calculate actual stats
    const totalStudents = students.length;
    const pendingApps = applications.length;
    const unreadMessages = messages.filter(m => !m.read).length;
    const revenue = totalStudents * 300; // Mock calculation

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-gray-900">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Students', value: totalStudents, icon: Users, color: 'bg-blue-500' },
                    { label: 'Applications', value: pendingApps, icon: FileText, color: 'bg-purple-500' },
                    { label: 'Est. Revenue', value: `$${revenue}`, icon: TrendingUp, color: 'bg-green-500' },
                    { label: 'Messages', value: unreadMessages, icon: AlertCircle, color: 'bg-orange-500' },
                ].map((stat, i) => (
                    <Card key={i} className="flex items-center gap-4 p-6 hover:shadow-lg transition-shadow border-none">
                        <div className={`p-4 rounded-2xl ${stat.color} text-white shadow-lg shadow-gray-200`}>
                            <stat.icon size={24} />
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 border-none">
                    <h3 className="font-bold text-lg text-gray-900 mb-4">Recent Applications</h3>
                    {applications.length === 0 ? (
                        <p className="text-gray-400 text-sm">No pending applications.</p>
                    ) : (
                        <div className="space-y-4">
                            {applications.slice(0, 3).map(app => (
                                <div key={app.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                                    <div>
                                        <p className="font-bold text-gray-800">{app.childName}</p>
                                        <p className="text-xs text-gray-500">{app.program}</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => approveApplication(app.id)} className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"><CheckCircle size={16} /></button>
                                        <button onClick={() => deleteApplication(app.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"><Trash2 size={16} /></button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    {applications.length > 3 && (
                        <Button variant="ghost" size="sm" className="w-full mt-4 text-primary-600">View All</Button>
                    )}
                </Card>

                <Card className="p-6 border-none text-center h-64 flex flex-col items-center justify-center border-dashed border-2 border-gray-200">
                    <h3 className="text-gray-400 font-bold">Revenue Chart</h3>
                    <p className="text-gray-300 text-sm">Graph placeholder</p>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
