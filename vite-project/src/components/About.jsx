import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="glass rounded-3xl p-8 md:p-12 lg:p-16 border border-cyan-400/20 shadow-[0_0_30px_rgba(0,240,255,0.05)] hover:shadow-[0_0_50px_rgba(0,240,255,0.15)] transition-shadow duration-500 overflow-hidden relative"
            >
                {/* Decorative Grid Background */}
                <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, #00f0ff 1px, transparent 1px), linear-gradient(to bottom, #00f0ff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl sm:text-5xl font-bold font-space text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 inline-block drop-shadow-[0_0_10px_rgba(255,42,133,0.8)] mb-4">
                        About Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto rounded-full shadow-[0_0_10px_rgba(0,240,255,0.5)]"></div>

                    <div className="text-left space-y-6 max-w-4xl mx-auto">
                        {/* Summary */}
                        <p className="text-lg text-gray-300 leading-relaxed text-center mb-10">
                            I am an <span className="text-cyan-400 font-bold">Associate Software Engineer</span> with a strong foundation in backend development, reactive systems, and modern architecture. I am passionate about building scalable, high-performance applications and optimizing data pipelines.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Experience Section */}
                            <div className="glass p-6 rounded-2xl border border-white/5 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all hover:border-cyan-400/30">
                                <h3 className="text-2xl font-space font-bold text-pink-500 mb-4 inline-flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_10px_#ff2a85]"></span>
                                    Experience
                                </h3>

                                <div className="space-y-4">
                                    <div className="relative pl-4 border-l-2 border-cyan-400/30">
                                        <div className="absolute w-3 h-3 bg-cyan-400 rounded-full -left-[7px] top-1 shadow-[0_0_8px_#00f0ff]"></div>
                                        <h4 className="text-lg font-bold text-white">Associate Software Engineer</h4>
                                        <p className="text-cyan-300 text-sm font-space">IOLITE Technologies Pvt Ltd, Bangalore</p>
                                        <p className="text-gray-400 text-xs mt-1 mb-2">August 2025 - Present</p>
                                    </div>

                                    <div className="relative pl-4 border-l-2 border-cyan-400/30">
                                        <div className="absolute w-3 h-3 bg-cyan-400/50 rounded-full -left-[7px] top-1"></div>
                                        <h4 className="text-lg font-bold text-white">Backend Developer Intern</h4>
                                        <p className="text-cyan-300 text-sm font-space">IOLITE Technologies Pvt Ltd, Bangalore</p>
                                        <p className="text-gray-400 text-xs mt-1">May 2025 - Aug 2025</p>
                                    </div>
                                </div>
                            </div>

                            {/* Education Section */}
                            <div className="glass p-6 rounded-2xl border border-white/5 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all hover:border-pink-500/30">
                                <h3 className="text-2xl font-space font-bold text-cyan-400 mb-4 inline-flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#00f0ff]"></span>
                                    Education
                                </h3>

                                <div className="space-y-4">
                                    <div className="relative pl-4 border-l-2 border-pink-500/30">
                                        <div className="absolute w-3 h-3 bg-pink-500 rounded-full -left-[7px] top-1 shadow-[0_0_8px_#ff2a85]"></div>
                                        <h4 className="text-lg font-bold text-white">Bachelor of Computer Applications (BCA)</h4>
                                        <p className="text-pink-300 text-sm font-space">St Annes Degree College</p>
                                        <p className="text-gray-400 text-xs mt-1">Virajpet, Kodagu</p>
                                    </div>

                                    <div className="relative pl-4 border-l-2 border-pink-500/30">
                                        <div className="absolute w-3 h-3 bg-pink-500/50 rounded-full -left-[7px] top-1"></div>
                                        <h4 className="text-lg font-bold text-white">PUC (PCMC)</h4>
                                        <p className="text-pink-300 text-sm font-space">St Annes PU College for Girls</p>
                                        <p className="text-gray-400 text-xs mt-1">Bangalore</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Projects & Contributions */}
                        <div className="mt-8 glass p-6 rounded-2xl border border-white/5 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                            <h3 className="text-2xl font-space font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 mb-6 text-center">
                                Key Contributions & Architecture
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-400/30 transition-colors">
                                    <h4 className="text-cyan-400 font-bold mb-2">Reactive Systems</h4>
                                    <p className="text-gray-300 text-sm">Developed high-performance microservices using Java Hibernate Reactive and Spring WebFlux for non-blocking I/O.</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-pink-500/30 transition-colors">
                                    <h4 className="text-pink-400 font-bold mb-2">Messaging</h4>
                                    <p className="text-gray-300 text-sm">Implemented asynchronous communication via Apache Kafka for event-driven service interaction.</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-pink-500/30 transition-colors">
                                    <h4 className="text-pink-400 font-bold mb-2">API Integration</h4>
                                    <p className="text-gray-300 text-sm">Leveraged WebClient for reactive service-to-service calls and integrated Google Calendar API.</p>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5 hover:border-cyan-400/30 transition-colors">
                                    <h4 className="text-cyan-400 font-bold mb-2">Data & DevOps</h4>
                                    <p className="text-gray-300 text-sm">Managed complex data migrations using Job Schedulers and optimized PostgreSQL/MySQL with DTO projections.</p>
                                </div>
                            </div>

                            <div className="mt-4 p-4 bg-white/5 rounded-xl border border-white/5">
                                <h4 className="text-white font-bold mb-2">System Modules</h4>
                                <p className="text-gray-300 text-sm">Built and maintained the Regulation Document, Support Request, and Student Feedback systems.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
