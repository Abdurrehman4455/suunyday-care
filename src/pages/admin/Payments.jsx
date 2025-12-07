import React from 'react';
import Card from '../../components/ui/Card';
import { useData } from '../../context/DataContext';
import { CreditCard, DollarSign } from 'lucide-react';

const Payments = () => {
    const { payments } = useData();

    // Calculate Total Revenue
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-display font-bold text-gray-900">Payments & Revenue</h2>
                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                    <DollarSign size={20} /> Total: ${totalRevenue}
                </div>
            </div>

            {payments.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                    <CreditCard size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-400">No payment history.</p>
                </div>
            ) : (
                <Card className="overflow-hidden border-none shadow-sm">
                    <table className="w-full">
                        <thead className="bg-gray-50 text-gray-500 text-sm">
                            <tr>
                                <th className="px-6 py-4 text-left font-medium">Date</th>
                                <th className="px-6 py-4 text-left font-medium">Payer</th>
                                <th className="px-6 py-4 text-left font-medium">Package</th>
                                <th className="px-6 py-4 text-left font-medium">Amount</th>
                                <th className="px-6 py-4 text-right font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {payments.map((payment) => (
                                <tr key={payment.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 text-gray-600">{payment.date}</td>
                                    <td className="px-6 py-4 font-bold text-gray-900">{payment.parentName}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold uppercase">{payment.package}</span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-800">${payment.amount}</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="px-2 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-bold uppercase">
                                            {payment.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
            )}
        </div>
    );
};

export default Payments;
