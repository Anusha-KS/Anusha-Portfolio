import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
// Ensure we use the exact image provided by the user
import profileImage from '../assets/anusha.jpeg';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-12">
            <div className="flex flex-col-reverse lg:flex-row items-center justify-between w-full gap-12">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 text-center lg:text-left"
                >
                    <div className="inline-block px-4 py-2 rounded-full glass border border-cyan-400/30 text-cyan-400 font-space text-sm mb-6 uppercase tracking-wider shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                        🚀 Welcome to my Universe
                    </div>
                    <h1 className="text-5xl sm:text-7xl font-bold font-space mb-4 leading-tight">
                        Hi, I'm <br className="hidden lg:block" />
                        <span className="neon-gradient-text drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]">Anusha KS</span>
                    </h1>
                    <h2 className="text-2xl sm:text-3xl text-gray-300 font-medium mb-6">
                        Associate Software Engineer
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto lg:mx-0 mb-8 text-lg leading-relaxed">
                        I specialize in building high-concurrency, reactive backend systems and event-driven microservices. Focused on developing scalable architectures that ensure data integrity and seamless service-to-service communication.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                        {/* <a href="#projects" className="px-8 py-3 rounded-md bg-cyan-400 text-black font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(0,240,255,1)] hover:shadow-[0_0_30px_rgba(0,240,255,1)] hover:bg-white transition-all duration-300 transform hover:scale-105 inline-block text-center">
                            View Projects
                        </a> */}
                        <a href="#contact" className="px-8 py-3 rounded-md border border-pink-500 text-pink-500 font-bold uppercase tracking-widest hover:bg-pink-500/10 shadow-[0_0_10px_rgba(255,42,133,0.4)] hover:shadow-[0_0_20px_rgba(255,42,133,0.8)] transition-all duration-300 inline-block text-center">
                            Contact Me
                        </a>
                    </div>

                    <div className="mt-12 flex items-center justify-center lg:justify-start gap-6">
                        <a href="https://github.com/Anusha-KS" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 text-3xl transition-colors drop-shadow-[0_0_5px_rgba(0,240,255,0)] hover:drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]">
                            <FaGithub />
                        </a>
                        <a href="https://linkedin.com/in/anusha-k-s-379914293" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 text-3xl transition-colors drop-shadow-[0_0_5px_rgba(74,0,224,0)] hover:drop-shadow-[0_0_10px_rgba(74,0,224,0.8)]">
                            <FaLinkedin />
                        </a>
                    </div>
                </motion.div>

                {/* Image Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 flex justify-center lg:justify-end"
                >
                    <div className="relative group w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 mt-10 lg:mt-0">
                        {/* Glowing outer box */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-pink-500 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute inset-2 border-2 border-white/20 z-10 glass"></div>

                        {/* Image Container */}
                        <div className="absolute inset-4 overflow-hidden border-2 border-[#0a0015] z-20 shadow-2xl">
                            <img
                                src={profileImage}
                                alt="Anusha"
                                className="w-full h-full object-cover object-center filter saturate-110 contrast-110 group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Linear Edge Elements */}
                        <div className="absolute -inset-6 border border-cyan-400/30 z-0 transition-all duration-700 group-hover:-inset-8 group-hover:border-pink-500/50"></div>
                        <div className="absolute -top-4 -left-4 w-8 h-1 bg-cyan-400 shadow-[0_0_10px_rgba(0,240,255,1)] z-30"></div>
                        <div className="absolute -top-4 -left-4 w-1 h-8 bg-cyan-400 shadow-[0_0_10px_rgba(0,240,255,1)] z-30"></div>

                        <div className="absolute -bottom-4 -right-4 w-8 h-1 bg-pink-500 shadow-[0_0_15px_rgba(255,42,133,1)] z-30"></div>
                        <div className="absolute -bottom-4 -right-4 w-1 h-8 bg-pink-500 shadow-[0_0_15px_rgba(255,42,133,1)] z-30"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
