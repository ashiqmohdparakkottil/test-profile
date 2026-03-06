import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';

const Education = () => {
    const educationData = [
        {
            icon: GraduationCap,
            title: 'Bachelor of Computer Application (BCA)',
            institution: "St. Mary's College Puthanagadi, Malappuram",
            period: '2021 - 2024'
        },
        {
            icon: BookOpen,
            title: 'SOFTWARE TESTING',
            institution: 'LUMINAR TECHNOLAB, ERNAKULAM',
            period: '2024 - 2025'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.3, delayChildren: 0.1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 60, scale: 0.9 },
        visible: {
            opacity: 1, y: 0, scale: 1,
            transition: { type: 'spring', stiffness: 80, damping: 14 }
        }
    };

    return (
        <section id="education">
            <div className="container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={cardVariants} className="section-title">Education</motion.h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {educationData.map((edu, index) => (
                            <motion.div
                                key={index}
                                variants={cardVariants}
                                className="glass-panel"
                                style={{ padding: '2rem', position: 'relative', overflow: 'hidden', cursor: 'default' }}
                                whileHover={{
                                    y: -10,
                                    boxShadow: '0 20px 40px rgba(0, 242, 254, 0.2)',
                                    borderColor: 'var(--accent-primary)',
                                    transition: { type: 'spring', stiffness: 300, damping: 20 }
                                }}
                            >
                                {/* Decorative gradient corner */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0, right: 0,
                                    width: '80px', height: '80px',
                                    background: 'linear-gradient(135deg, transparent 50%, rgba(0, 242, 254, 0.1) 100%)',
                                    borderRadius: '0 16px 0 0'
                                }} />

                                <motion.div
                                    style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}
                                    whileHover={{ x: 5 }}
                                >
                                    <motion.div
                                        whileHover={{ rotate: 15, scale: 1.2 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                    >
                                        <edu.icon size={28} style={{ color: 'var(--accent-primary)' }} />
                                    </motion.div>
                                    <h3 style={{ fontSize: '1.3rem' }}>{edu.title}</h3>
                                </motion.div>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{edu.institution}</p>
                                <p className="text-gradient" style={{ fontWeight: 600 }}>{edu.period}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
