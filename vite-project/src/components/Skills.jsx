import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaJava, FaDocker, FaHtml5, FaCss3Alt } from 'react-icons/fa';
import { SiTailwindcss, SiJavascript, SiSpringboot, SiHibernate, SiApachekafka, SiPostgresql, SiMysql, SiGraphql } from 'react-icons/si';

const skills = [
    { name: 'Java', icon: <FaJava className="text-[#007396]" /> },
    { name: 'Spring WebFlux', icon: <SiSpringboot className="text-[#6DB33F]" /> },
    { name: 'Hibernate Reactive', icon: <SiHibernate className="text-[#59666C]" /> },
    { name: 'Apache Kafka', icon: <SiApachekafka className="text-[#231F20]" /> },
    { name: 'PostgreSQL', icon: <SiPostgresql className="text-[#4169E1]" /> },
    { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },
    { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" /> },
    { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" /> },
];

const Skills = () => {
    return (
        <section id="skills" className="py-24 relative z-10">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold font-space text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500 drop-shadow-[0_0_15px_rgba(0,240,255,0.7)]">
                        Technical Arsenal
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-cyan-400 mx-auto rounded-full shadow-[0_0_10px_rgba(255,42,133,0.5)]"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg mt-6">
                        Specializing in reactive microservices and event-driven architectures to build highly scalable, non-blocking backend systems.
                    </p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.1 }
                        }
                    }}
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 px-4"
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, scale: 0.8 },
                                visible: { opacity: 1, scale: 1 }
                            }}
                            whileHover={{ scale: 1.05 }}
                            className="group glass p-6 rounded-2xl flex flex-col items-center justify-center gap-4 border border-white/5 hover:border-cyan-400/50 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            {/* Glowing Icon Container */}
                            <div className="text-5xl drop-shadow-[0_0_10px_rgba(0,0,0,0.8)] group-hover:drop-shadow-[0_0_15px_rgba(0,240,255,1)] transition-all duration-300 transform group-hover:scale-110">
                                {skill.icon}
                            </div>

                            <span className="font-medium text-gray-300 group-hover:text-white transition-colors duration-300 font-space tracking-wide">
                                {skill.name}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
