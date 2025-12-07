import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Lock, CheckCircle, Loader } from 'lucide-react';
import Button from '../ui/Button';

const PaymentModal = ({ isOpen, onClose, plan, onPaymentComplete }) => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [cardData, setCardData] = useState({ number: '', name: '', expiry: '', cvc: '' });

    if (!isOpen) return null;

    const handlePayment = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate network request
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            setTimeout(() => {
                onPaymentComplete(cardData.name);
                setIsSuccess(false);
                setCardData({ number: '', name: '', expiry: '', cvc: '' }); // Reset
                onClose();
            }, 2000);
        }, 2000);
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const parts = [];
        for (let i = 0; i < v.length; i += 4) {
            parts.push(v.substring(i, i + 4));
        }
        if (parts.length > 1) {
            return parts.join(' ');
        } else {
            return value;
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden relative"
                >
                    {/* Header */}
                    <div className="bg-gray-50 p-6 border-b border-gray-100 flex justify-between items-center">
                        <div>
                            <h3 className="text-xl font-display font-bold text-gray-900">Secure Payment</h3>
                            <div className="flex items-center gap-1 text-xs text-green-600 font-bold mt-1">
                                <Lock size={12} /> SSL Encrypted
                            </div>
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        {isSuccess ? (
                            <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                                    <CheckCircle size={40} />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
                                <p className="text-gray-500">Thank you for your enrollment. We have received your payment for the <span className="font-bold text-primary-600">{plan?.prog}</span>.</p>
                            </div>
                        ) : isProcessing ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <Loader size={48} className="text-primary-500 animate-spin mb-6" />
                                <h3 className="text-xl font-bold text-gray-900">Processing...</h3>
                                <p className="text-gray-500">Please do not close this window.</p>
                            </div>
                        ) : (
                            <form onSubmit={handlePayment} className="space-y-6">
                                <div className="p-4 bg-primary-50 rounded-xl border border-primary-100 flex justify-between items-center mb-6">
                                    <div>
                                        <p className="text-xs font-bold text-primary-600 uppercase tracking-wide">Selected Plan</p>
                                        <p className="font-bold text-gray-900 text-lg">{plan?.prog}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-2xl text-primary-600">{plan?.price}</p>
                                        <p className="text-xs font-bold text-gray-400 uppercase">{plan?.period}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-700">Cardholder Name</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                            placeholder="John Doe"
                                            value={cardData.name}
                                            onChange={e => setCardData({ ...cardData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-700">Card Number</label>
                                        <div className="relative">
                                            <input
                                                required
                                                type="text"
                                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                                placeholder="0000 0000 0000 0000"
                                                maxLength="19"
                                                value={cardData.number}
                                                onChange={e => setCardData({ ...cardData, number: formatCardNumber(e.target.value) })}
                                            />
                                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-sm font-bold text-gray-700">Expiry</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                                placeholder="MM/YY"
                                                maxLength="5"
                                                value={cardData.expiry}
                                                onChange={e => setCardData({ ...cardData, expiry: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-bold text-gray-700">CVC</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                                placeholder="123"
                                                maxLength="3"
                                                value={cardData.cvc}
                                                onChange={e => setCardData({ ...cardData, cvc: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Button type="submit" size="lg" className="w-full justify-center shadow-xl shadow-primary-200">
                                    Pay {plan?.price}
                                </Button>

                                <div className="text-center">
                                    <p className="text-xs text-gray-400">Payments are secure and encrypted.</p>
                                </div>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default PaymentModal;
