import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useData } from '../../context/DataContext';
import { Check, X } from 'lucide-react';

const Applications = () => {
    const { applications, approveApplication, deleteApplication } = useData();

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-gray-900">Pending Applications</h2>

            {applications.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                    <p className="text-gray-400">No pending applications at the moment.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {applications.map((app) => (
                        <Card key={app.id} className="p-6 border-l-4 border-l-primary-500 flex flex-col md:flex-row justify-between items-center gap-4 animate-in slide-in-from-bottom-2 duration-300">
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-lg text-gray-900">{app.childName} <span className="text-gray-400 font-normal text-sm">({app.age} years old)</span></h3>
                                    <span className="text-xs text-gray-400">{app.date}</span>
                                </div>
                                <p className="text-gray-600 text-sm mb-1">Applying for: <strong className="text-primary-600">{app.program}</strong></p>
                                <p className="text-gray-500 text-sm">Parent: {app.parentName} ({app.email})</p>
                            </div>
                            <div className="flex gap-3">
                                <Button size="sm" variant="outline" className="text-red-500 border-red-200 hover:bg-red-50 hover:border-red-300" onClick={() => deleteApplication(app.id)}>
                                    <X size={18} className="mr-1" /> Reject
                                </Button>
                                <Button size="sm" className="bg-green-500 hover:bg-green-600 border-green-700 shadow-green-200" onClick={() => approveApplication(app.id)}>
                                    <Check size={18} className="mr-1" /> Approve
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Applications;
