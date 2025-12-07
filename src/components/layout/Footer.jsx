import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative mt-20">
            {/* Decorative Wave SVG */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 -translate-y-[98%]">
                <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[120px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
                </svg>
            </div>

            <div className="bg-white pt-16 pb-8 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div className="col-span-1 md:col-span-1">
                            <span className="font-display font-bold text-2xl text-gray-800 tracking-tight mb-4 block">
                                Sunny<span className="text-primary-500">Day</span>
                            </span>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium">
                                Providing a safe, nurturing, and fun environment for your little ones to grow, learn, and play.
                            </p>
                            <div className="flex gap-4">
                                {['Facebook', 'Instagram', 'Twitter'].map((social, i) => (
                                    <a key={i} href="#" className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full text-gray-400 hover:bg-primary-50 hover:text-primary-500 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md">
                                        {i === 0 && <Facebook size={18} />}
                                        {i === 1 && <Instagram size={18} />}
                                        {i === 2 && <Twitter size={18} />}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="font-display font-bold text-gray-900 text-lg mb-6">Quick Links</h3>
                            <ul className="space-y-3">
                                {['About Us', 'Our Programs', 'Photo Gallery', 'Admissions', 'Contact Us'].map((item, i) => (
                                    <li key={i}>
                                        <NavLink to="/about" className="text-gray-500 hover:text-primary-600 text-sm font-medium transition-colors flex items-center gap-2 hover:translate-x-1 duration-200">
                                            <span className="w-1.5 h-1.5 rounded-full bg-primary-300"></span>
                                            {item}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h3 className="font-display font-bold text-gray-900 text-lg mb-6">Contact Us</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4 text-gray-500 text-sm font-medium group">
                                    <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                                        <MapPin size={16} className="text-primary-500" />
                                    </div>
                                    <span className="mt-1.5">123 Sunshine Avenue,<br />Happy Valley, CA 90210</span>
                                </li>
                                <li className="flex items-center gap-4 text-gray-500 text-sm font-medium group">
                                    <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                                        <Phone size={16} className="text-primary-500" />
                                    </div>
                                    <span>(555) 123-4567</span>
                                </li>
                                <li className="flex items-center gap-4 text-gray-500 text-sm font-medium group">
                                    <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center shrink-0 group-hover:bg-primary-100 transition-colors">
                                        <Mail size={16} className="text-primary-500" />
                                    </div>
                                    <span>hello@sunnyday.com</span>
                                </li>
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div className="bg-secondary-50 p-6 rounded-3xl border border-secondary-100">
                            <h3 className="font-display font-bold text-secondary-900 text-lg mb-2">Newsletter</h3>
                            <p className="text-secondary-600/80 text-sm mb-4">Subscribe to get latest updates.</p>
                            <form className="space-y-3">
                                <input
                                    type="email"
                                    placeholder="email@example.com"
                                    className="w-full px-4 py-2.5 rounded-xl border border-secondary-200 focus:outline-none focus:border-secondary-400 focus:ring-2 focus:ring-secondary-200 text-sm bg-white"
                                />
                                <button type="button" className="w-full bg-secondary-500 text-white font-bold py-2.5 rounded-xl hover:bg-secondary-600 transition-transform active:scale-95 text-sm shadow-lg shadow-secondary-200">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm font-medium">© 2024 Sunny Day Care. All rights reserved.</p>
                        <div className="flex items-center gap-1 text-gray-400 text-sm font-medium px-4 py-1 bg-gray-50 rounded-full">
                            <span>Made with</span>
                            <Heart size={14} className="text-red-400 fill-red-400 animate-pulse" />
                            <span>for kids</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
