import React from 'react';
import Card from '../../components/ui/Card';
import { useData } from '../../context/DataContext';
import { Trash2, Mail } from 'lucide-react';

const Messages = () => {
    const { messages, deleteMessage } = useData();

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-gray-900">Inbox</h2>

            {messages.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                    <Mail size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-400">No new messages.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {messages.map((msg) => (
                        <Card key={msg.id} className="p-6 cursor-pointer hover:shadow-md transition-shadow group relative">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-gray-900">{msg.subject}</h3>
                                    <p className="text-sm text-primary-600 font-medium">{msg.name} &lt;{msg.email}&gt;</p>
                                </div>
                                <span className="text-xs text-gray-400">{msg.date}</span>
                            </div>
                            <p className="text-gray-600 mt-4 leading-relaxed bg-gray-50 p-4 rounded-xl text-sm">
                                {msg.message}
                            </p>

                            <button
                                onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                                className="absolute top-6 right-6 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                title="Delete Message"
                            >
                                <Trash2 size={18} />
                            </button>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Messages;
