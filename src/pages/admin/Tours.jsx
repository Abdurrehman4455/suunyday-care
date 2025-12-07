import React from 'react';
import Card from '../../components/ui/Card';
import { useData } from '../../context/DataContext';
import { Calendar, Trash2, Clock, MapPin } from 'lucide-react';

const Tours = () => {
    const { tours, deleteTour } = useData();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-display font-bold text-gray-900">Scheduled Tours</h2>
                <div className="bg-primary-50 text-primary-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                    <Calendar size={20} /> Upcoming: {tours.length}
                </div>
            </div>

            {tours.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                    <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-400">No scheduled tours.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tours.map((tour) => (
                        <Card key={tour.id} className="p-6 border-none hover:shadow-lg transition-shadow relative group">
                            <button
                                onClick={() => deleteTour(tour.id)}
                                className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors"
                                title="Cancel Tour"
                            >
                                <Trash2 size={18} />
                            </button>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold text-lg">
                                    {tour.parentName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{tour.parentName}</h3>
                                    <p className="text-xs text-gray-500 uppercase">{tour.status}</p>
                                </div>
                            </div>

                            <div className="space-y-3 text-sm text-gray-600">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} className="text-primary-500" />
                                    <span className="font-medium">{tour.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={16} className="text-primary-500" />
                                    <span className="font-medium">{tour.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} className="text-primary-500" />
                                    <span className="font-medium">Main Campus</span>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-xs">
                                <div className="text-gray-400">Contact</div>
                                <a href={`mailto:${tour.email}`} className="text-primary-600 font-bold hover:underline">{tour.email}</a>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Tours;
