import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Sun } from 'lucide-react';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [childName, setChildName] = useState('');
    const [childAge, setChildAge] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { signup } = useAuth();
    const { addStudent } = useData(); // Get addStudent from DataContext
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await signup(name, email, password, childName, childAge);

        // Add the child to the Students list for Admin visibility
        addStudent({
            name: childName,
            age: childAge,
            parent: name,
            program: 'New Registration', // Default program
            status: 'Active'
        });

        navigate('/dashboard');
        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden py-10 px-4">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-200 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute top-0 left-0 w-80 h-80 bg-primary-200 rounded-full blur-3xl opacity-30"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="text-center mb-8">
                    <NavLink to="/" className="inline-flex items-center gap-2 group mb-6">
                        <div className="p-2 bg-gradient-to-br from-primary-400 to-primary-500 rounded-full text-white shadow-lg">
                            <Sun size={24} className="text-white fill-white" />
                        </div>
                        <span className="font-display font-bold text-2xl text-gray-800">Sunny<span className="text-primary-500">Day</span></span>
                    </NavLink>
                    <h2 className="text-3xl font-display font-bold text-gray-900">Join the Family</h2>
                    <p className="text-gray-500 mt-2">Create an account to track your child's journey.</p>
                </div>

                <Card className="p-8 shadow-2xl border-gray-100 backdrop-blur-sm bg-white/90">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Parent's Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                placeholder="Jane Doe"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Child's Name</label>
                                <input
                                    type="text"
                                    value={childName}
                                    onChange={(e) => setChildName(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                    placeholder="Leo"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700 ml-1">Child's Age</label>
                                <input
                                    type="number"
                                    value={childAge}
                                    onChange={(e) => setChildAge(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                    placeholder="4"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                placeholder="parent@sunnyday.com"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:bg-white focus:border-primary-400 focus:outline-none transition-all"
                                placeholder="Create a strong password"
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="w-full justify-center shadow-lg shadow-primary-200"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Creating Account...' : 'Sign Up'}
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-gray-500">
                        Already have an account? <NavLink to="/login" className="text-primary-600 font-bold hover:underline">Sign In</NavLink>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default Signup;
