import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Sun } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);
        try {
            const user = await login(email, password);
            if (user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 relative overflow-hidden py-10 px-4">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute top-1/2 -left-20 w-80 h-80 bg-secondary-200 rounded-full blur-3xl opacity-30"></div>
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
                    <h2 className="text-3xl font-display font-bold text-gray-900">Welcome Back!</h2>
                    <p className="text-gray-500 mt-2">Sign in to access your dashboard.</p>
                </div>

                <Card className="p-8 shadow-2xl border-gray-100 backdrop-blur-sm bg-white/90">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 text-center font-medium">
                                {error}
                            </div>
                        )}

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
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            size="lg"
                            className="w-full justify-center shadow-lg shadow-primary-200"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Signing In...' : 'Sign In'}
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-gray-500">
                        Don't have an account? <NavLink to="/signup" className="text-primary-600 font-bold hover:underline">Sign up</NavLink>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-100 text-center text-xs text-gray-400 space-y-1">
                        <p>Demo Admin: admin@sunnyday.com / admin123</p>
                        <p>Demo Parent: parent@sunnyday.com / parent123</p>
                    </div>
                </Card>
            </motion.div>
        </div>
    );
};

export default Login;
