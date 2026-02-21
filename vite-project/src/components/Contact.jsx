import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCheck, FaExclamationCircle } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const formRef = useRef();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ isSubmitting: false, message: '', type: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus({ isSubmitting: true, message: '', type: '' });

        // IMPORTANT: You will need to replace these with your actual EmailJS credentials
        // Sign up at https://www.emailjs.com/
        const SERVICE_ID = "service_17cnufk";
        const TEMPLATE_ID = "template_bi9hfcs";
        const PUBLIC_KEY = "RUeaEARu0iJKW3WLt";

        emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            {
                from_name: formData.name,
                from_email: formData.email,
                message: formData.message,
                to_name: "Anusha",
            },
            PUBLIC_KEY
        )
            .then(() => {
                setStatus({
                    isSubmitting: false,
                    message: "Message sent successfully! I'll get back to you soon.",
                    type: 'success'
                });
                setFormData({ name: '', email: '', message: '' });

                // Clear success message after 5 seconds
                setTimeout(() => setStatus({ isSubmitting: false, message: '', type: '' }), 5000);
            })
            .catch((error) => {
                console.error('Email sending failed:', error);
                setStatus({
                    isSubmitting: false,
                    message: "Failed to send message. Please try again or email me directly.",
                    type: 'error'
                });
            });
    };

    return (
        <section id="contact" className="py-24 relative z-10 w-full overflow-hidden pb-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold font-space text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 drop-shadow-[0_0_15px_rgba(0,240,255,0.7)]">
                        Initiate Contact
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-cyan-400 mx-auto rounded-full shadow-[0_0_10px_rgba(255,42,133,0.5)]"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg mt-6">
                        Ready to build something amazing? Send me a message from your galaxy to mine.
                    </p>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-12 bg-[#0a0015]/80 p-8 sm:p-12 rounded-3xl border border-cyan-400/20 glass shadow-[0_0_50px_rgba(0,240,255,0.1)] hover:shadow-[0_0_80px_rgba(0,240,255,0.15)] transition-shadow duration-500">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6 }}
                        className="flex-1 space-y-8"
                    >
                        <h3 className="text-3xl font-bold font-space mb-6 text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                            Let's Connect
                        </h3>

                        <div className="space-y-6 text-gray-300">
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full glass border border-white/5 text-cyan-400 text-xl group-hover:bg-cyan-400 group-hover:text-black transition-colors duration-300 shadow-[0_0_10px_rgba(0,240,255,0.2)] group-hover:shadow-[0_0_20px_rgba(0,240,255,1)]">
                                    <FaEnvelope />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider font-space">Email</p>
                                    <p className="font-medium group-hover:text-cyan-400 transition-colors">anushaks190@gmail.com</p>
                                </div>
                            </div>

                            {/* <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full glass border border-white/5 text-pink-500 text-xl group-hover:bg-pink-500 group-hover:text-white transition-colors duration-300 shadow-[0_0_10px_rgba(255,42,133,0.2)] group-hover:shadow-[0_0_20px_rgba(255,42,133,1)]">
                                    <FaPhoneAlt />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider font-space">Phone</p>
                                    <p className="font-medium group-hover:text-pink-500 transition-colors">9535525574</p>
                                </div>
                            </div> */}

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center rounded-full glass border border-white/5 text-purple-500 text-xl group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300 shadow-[0_0_10px_rgba(168,85,247,0.2)] group-hover:shadow-[0_0_20px_rgba(168,85,247,1)]">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400 uppercase tracking-wider font-space">Location</p>
                                    <p className="font-medium group-hover:text-purple-400 transition-colors">Bangalore, India</p>
                                </div>
                            </div>
                        </div>

                        {/* Social Links Mini */}
                        <div className="pt-8 border-t border-white/10 mt-8">
                            <p className="text-sm text-gray-400 uppercase tracking-wider font-space mb-4">Also find me on</p>
                            <div className="flex gap-4">
                                <a href="https://linkedin.com/in/anusha-k-s-379914293" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full glass border border-white/5 text-gray-400 hover:text-blue-500 hover:border-blue-500/50 transition-all duration-300 shadow-[0_0_5px_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_rgba(59,130,246,0.8)] transform hover:-translate-y-1">
                                    in
                                </a>
                                <a href="https://github.com/Anusha-KS" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-full glass border border-white/5 text-gray-400 hover:text-white hover:border-white/50 transition-all duration-300 shadow-[0_0_5px_rgba(0,0,0,0.5)] hover:shadow-[0_0_15px_rgba(255,255,255,0.8)] transform hover:-translate-y-1">
                                    git
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-[1.5]"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="relative group">
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Name"
                                        className="w-full bg-[#1a0b2e]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300"
                                    />
                                    <div className="absolute inset-0 rounded-xl border-cyan-400 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_10px_rgba(0,240,255,0.1)]"></div>
                                </div>

                                <div className="relative group">
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="Your Email"
                                        className="w-full bg-[#1a0b2e]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:shadow-[0_0_15px_rgba(255,42,133,0.3)] transition-all duration-300"
                                    />
                                    <div className="absolute inset-0 rounded-xl border-pink-500 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_10px_rgba(255,42,133,0.1)]"></div>
                                </div>
                            </div>

                            <div className="relative group">
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="Your Message..."
                                    className="w-full bg-[#1a0b2e]/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300 resize-none"
                                ></textarea>
                                <div className="absolute inset-0 rounded-xl border-cyan-400 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_10px_rgba(0,240,255,0.1)]"></div>
                            </div>

                            <button
                                type="submit"
                                disabled={status.isSubmitting}
                                className={`w-full sm:w-auto px-8 py-4 flex items-center justify-center gap-3 rounded-xl font-bold uppercase tracking-widest transition-all duration-300 transform ${status.isSubmitting ? 'bg-gray-600 cursor-not-allowed text-gray-400' : 'bg-gradient-to-r from-cyan-400 to-blue-600 text-black shadow-[0_0_20px_rgba(0,240,255,0.6)] hover:shadow-[0_0_30px_rgba(0,240,255,1)] hover:-translate-y-1'}`}
                            >
                                <span>{status.isSubmitting ? 'Sending...' : 'Send Message'}</span>
                                <FaPaperPlane className={status.isSubmitting ? 'animate-pulse' : ''} />
                            </button>

                            {/* Status Messages */}
                            {status.message && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex items-center gap-3 p-4 rounded-xl border ${status.type === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-red-500/10 border-red-500/50 text-red-400'}`}
                                >
                                    {status.type === 'success' ? <FaCheck /> : <FaExclamationCircle />}
                                    <p className="text-sm font-medium">{status.message}</p>
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div >
        </section >
    );
};

export default Contact;
