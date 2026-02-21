import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaLaptopCode } from 'react-icons/fa';

const Navbar = () => {
    const [navBackground, setNavBackground] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setNavBackground(true);
            } else {
                setNavBackground(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = ['About', 'Skills', 'Contact'];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBackground ? 'bg-[#0a0015]/80 backdrop-blur-md border-b border-white/10 shadow-[0_0_15px_rgba(0,240,255,0.1)]' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 py-4 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer font-space text-2xl font-bold">
                    <FaLaptopCode className="text-cyan-400 text-3xl neon-text-glow" />
                    <span className="bg-gradient-to-r from-cyan-400 to-pink-500 text-transparent bg-clip-text">Anusha KS</span>
                </div>

                {/* Desktop Links */}
                <ul className="hidden md:flex space-x-8 items-center font-medium">
                    {navLinks.map((link) => (
                        <li key={link}>
                            <a href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">
                                {link}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href="/Anusha_KS_Java_Developer.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-2 rounded-full font-semibold border border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-all shadow-[0_0_10px_rgba(255,42,133,0.4)] hover:shadow-[0_0_20px_rgba(255,42,133,0.8)]"
                        >
                            Resume
                        </a>
                    </li>
                </ul>

                {/* Mobile Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-3xl text-gray-300 hover:text-cyan-400 transition-colors">
                        {mobileMenuOpen ? <HiX /> : <HiMenu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="md:hidden glass border-t border-white/10"
                >
                    <ul className="flex flex-col items-center py-6 space-y-4">
                        {navLinks.map((link) => (
                            <li key={link} className="w-full text-center">
                                <a
                                    href={`#${link.toLowerCase()}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block w-full py-2 text-gray-300 hover:text-cyan-400 hover:bg-white/5 transition-colors"
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                        <li className="pt-2">
                            <a
                                href="/Anusha_KS_Java_Developer.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-2 rounded-full font-semibold bg-pink-500 text-white shadow-[0_0_15px_rgba(255,42,133,0.6)]"
                            >
                                Resume
                            </a>
                        </li>
                    </ul>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
