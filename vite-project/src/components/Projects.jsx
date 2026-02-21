import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
    {
        title: 'Cosmic E-Commerce',
        description: 'A fully functional modern e-commerce platform with a glowing neon UI, robust state management, and an integrated payment gateway.',
        tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
        image: 'https://images.unsplash.com/photo-1557821552-17105153ce91?q=80&w=1000&auto=format&fit=crop',
        github: '#',
        live: '#',
    },
    {
        title: 'AI Image Generator',
        description: 'A Next.js application that harnesses the power of DALL-E 3 to generate stunning, high-quality images from text prompts.',
        tech: ['Next.js', 'OpenAI API', 'Tailwind', 'Framer Motion'],
        image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop',
        github: '#',
        live: '#',
    },
    {
        title: 'Neon Chat App',
        description: 'A real-time messaging application with WebSockets, featuring glassmorphism elements, dark mode, and encrypted private chats.',
        tech: ['React', 'Socket.io', 'Express', 'JWT'],
        image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1000&auto=format&fit=crop',
        github: '#',
        live: '#',
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 relative z-10 w-full overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold font-space text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-400 drop-shadow-[0_0_15px_rgba(255,42,133,0.7)]">
                        Featured Projects
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto rounded-full shadow-[0_0_10px_rgba(0,240,255,0.5)]"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg mt-6">
                        A showcase of my recent work, blending cutting-edge technology with futuristic design.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group glass rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/50 shadow-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] transition-all duration-500 flex flex-col h-full"
                        >
                            {/* Project Image */}
                            <div className="relative h-56 overflow-hidden">
                                <div className="absolute inset-0 bg-purple-900/40 mix-blend-overlay group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 border-b border-white/10 z-20"></div>
                            </div>

                            {/* Project Content */}
                            <div className="p-6 flex flex-col flex-1 relative z-20 bg-gradient-to-b from-[#1a0b2e]/90 to-[#0a0015]/90">
                                <h3 className="text-2xl font-bold text-white mb-3 font-space group-hover:text-cyan-400 transition-colors drop-shadow-[0_0_5px_rgba(0,0,0,0.8)]">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 mb-6 flex-1 text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-200 group-hover:border-cyan-400/30 transition-colors font-space tracking-wide shadow-[0_0_5px_rgba(0,0,0,0.5)]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5">
                                    <a
                                        href={project.github}
                                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <FaGithub className="text-xl" />
                                        <span className="text-sm font-medium">Code</span>
                                    </a>
                                    <a
                                        href={project.live}
                                        className="flex items-center gap-2 text-cyan-400 hover:text-pink-500 transition-colors drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] group-hover:drop-shadow-[0_0_8px_rgba(255,42,133,0.8)]"
                                    >
                                        <span className="text-sm font-medium">Live Demo</span>
                                        <FaExternalLinkAlt />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
