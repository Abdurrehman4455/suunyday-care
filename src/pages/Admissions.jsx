import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { NavLink } from 'react-router-dom';
import { FileText, Calendar, UserCheck, DollarSign, Download, ArrowRight, Check } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import Card from '../components/ui/Card';
import { useData } from '../context/DataContext';
import PaymentModal from '../components/payment/PaymentModal';
import BookTourModal from '../components/payment/BookTourModal';

const Admissions = () => {
    const { addApplication, processPayment, bookTour } = useData();
    const [formData, setFormData] = useState({ childName: '', age: '', program: 'Infant', parentName: '', email: '' });
    const [submitted, setSubmitted] = useState(false);

    // Tour State
    const [isTourOpen, setIsTourOpen] = useState(false);

    const handleBookTour = (tourDetails) => {
        bookTour(tourDetails);
    };

    // Payment State
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        addApplication(formData);
        setSubmitted(true);
        setFormData({ childName: '', age: '', program: 'Infant', parentName: '', email: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleSelectPlan = (plan) => {
        setSelectedPlan(plan);
        setIsPaymentOpen(true);
    };

    const handlePaymentComplete = (parentName) => {
        processPayment({
            parentName: parentName,
            amount: parseInt(selectedPlan.price.replace('$', '')),
            package: selectedPlan.prog,
            // In a real app we'd have more details
        });
    };

    return (
        <div className="bg-white min-h-screen">
            <PageHeader
                title="Join Our Family"
                subtitle="Embark on a journey of growth and discovery. Enrollment is simple."
                color="bg-gradient-to-r from-green-50 to-teal-50"
            />

            {/* Steps to Enroll */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">How to Enroll</h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">Three simple steps to secure your child's spot at Sunny Days.</p>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start relative gap-12 md:gap-0">
                    <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-1 bg-gray-100 z-0"></div>

                    {[
                        { icon: Calendar, title: 'Schedule a Tour', desc: 'Visit our campus, meet the teachers, and see the magic happens.', step: '01' },
                        { icon: FileText, title: 'Apply Online', desc: 'Fill out our secure application form below and submit necessary documents.', step: '02' },
                        { icon: UserCheck, title: 'Orientation', desc: 'Finalize details with our director and get ready for the first day!', step: '03' },
                    ].map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="text-center relative z-10 w-full md:w-1/3 px-4 group"
                        >
                            <div className="w-20 h-20 bg-white border-4 border-gray-100 group-hover:border-primary-400 transition-colors duration-300 shadow-xl rounded-full flex items-center justify-center mx-auto mb-8 relative">
                                <span className="absolute -top-3 -right-3 w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm border-4 border-white">
                                    {step.step}
                                </span>
                                <step.icon size={32} className="text-gray-700 group-hover:text-primary-500 transition-colors" />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-gray-500 leading-relaxed max-w-xs mx-auto font-medium mb-4">{step.desc}</p>
                            {i === 0 && (
                                <Button size="sm" variant="outline" onClick={() => setIsTourOpen(true)}>Book Now</Button>
                            )}
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Application Form Section */}
            <section className="py-12 max-w-4xl mx-auto px-4">
                <Card className="p-10 shadow-2xl border-primary-100">
                    <div className="text-center mb-8">
                        <h3 className="text-3xl font-display font-bold text-gray-900">Quick Application</h3>
                        <p className="text-gray-500">Start the process today by submitting your details.</p>
                    </div>

                    {submitted ? (
                        <div className="bg-green-50 text-green-700 p-8 rounded-2xl text-center border border-green-200">
                            <Check size={48} className="mx-auto mb-4" />
                            <h3 className="font-bold text-2xl mb-2">Application Received!</h3>
                            <p>We have received your application. Our team will review it and contact you shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Child's Name</label>
                                    <input type="text" required className="input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                        value={formData.childName} onChange={e => setFormData({ ...formData, childName: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Child's Age</label>
                                    <input type="number" required className="input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                        value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Program Interest</label>
                                    <select className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                        value={formData.program} onChange={e => setFormData({ ...formData, program: e.target.value })}>
                                        <option>Infant Program</option>
                                        <option>Toddler Program</option>
                                        <option>Preschool</option>
                                        <option>After School</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Parent's Name</label>
                                    <input type="text" required className="input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                        value={formData.parentName} onChange={e => setFormData({ ...formData, parentName: e.target.value })} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Email Address</label>
                                <input type="email" required className="input-field w-full px-4 py-3 rounded-xl bg-gray-50 border-none"
                                    value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                            </div>
                            <Button type="submit" size="lg" className="w-full justify-center">Submit Application <ArrowRight size={20} className="ml-2" /></Button>
                        </form>
                    )}
                </Card>
            </section>

            {/* Pricing and Applications */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Tuition Card */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100"
                        >
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">Tuition Plans</h2>
                                    <p className="text-gray-500">Secure your spot with an upfront payment.</p>
                                </div>
                                <div className="p-4 bg-green-50 text-green-600 rounded-2xl">
                                    <DollarSign size={32} />
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { prog: 'Infants (6w - 18m)', price: '$350', period: '/week' },
                                    { prog: 'Toddlers (18m - 3y)', price: '$325', period: '/week' },
                                    { prog: 'Preschool (3y - 5y)', price: '$300', period: '/week' },
                                    { prog: 'After School', price: '$150', period: '/week' },
                                ].map((item, i) => (
                                    <div key={i} className="flex justify-between items-center p-6 bg-gray-50/80 rounded-2xl border border-gray-100 hover:bg-gray-100 transition-colors">
                                        <div>
                                            <span className="font-bold text-gray-800 text-lg block">{item.prog}</span>
                                            <span className="text-primary-600 font-bold">{item.price} <span className="text-xs text-gray-400 uppercase">{item.period}</span></span>
                                        </div>
                                        <Button size="sm" onClick={() => handleSelectPlan(item)}>Select Plan</Button>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 flex gap-3 text-sm text-gray-500 bg-blue-50 p-4 rounded-xl">
                                <div className="mt-0.5"><Check size={16} className="text-blue-500" /></div>
                                <p>Tuition includes organic meals, snacks, and all learning materials. A one-time registration fee of $100 applies.</p>
                            </div>
                        </motion.div>

                        {/* Download & CTA */}
                        <div className="space-y-8">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="bg-gradient-to-br from-primary-400 to-primary-500 p-10 rounded-[2.5rem] text-center shadow-2xl shadow-primary-200/50 text-gray-900"
                            >
                                <h2 className="text-3xl font-display font-bold mb-4">Ready to Apply?</h2>
                                <p className="text-primary-900/70 mb-8 font-medium text-lg">
                                    Download our enrollment packet, fill it out at your convenience, and bring it with you to your tour.
                                </p>
                                <Button className="w-full justify-center bg-white border-none shadow-xl hover:bg-gray-50" size="lg">
                                    <Download size={20} className="mr-2" /> Download Application PDF
                                </Button>
                            </motion.div>

                            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 text-center">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Have Questions?</h3>
                                <p className="text-gray-500 mb-8">
                                    Our admissions team is happy to answer any questions about availability or waitlists.
                                </p>
                                <div className="flex flex-col gap-4">
                                    <Button variant="outline" className="w-full justify-center">View FAQs</Button>
                                    <NavLink to="/contact">
                                        <span className="text-primary-600 font-bold hover:underline">Contact Admissions Team</span>
                                    </NavLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Payment Modal */}
            <PaymentModal
                isOpen={isPaymentOpen}
                onClose={() => setIsPaymentOpen(false)}
                plan={selectedPlan}
                onPaymentComplete={handlePaymentComplete}
            />

            {/* Tour Modal */}
            <BookTourModal
                isOpen={isTourOpen}
                onClose={() => setIsTourOpen(false)}
                onBook={handleBookTour}
            />
        </div>
    );
};

export default Admissions;
