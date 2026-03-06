import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            role: 'Quality Analyst',
            company: 'Spinecodes, Malappuram',
            period: 'JLY 2025 - PRESENT',
            description: [
                'Performed manual testing to validate functionality and ensure the application met business requirements.',
                'Designed and executed test cases, identified defects, and worked with developers to resolve issues.',
                'Conducted regression and smoke testing to maintain system stability and quality.',
                'Ensured test coverage by reviewing requirements and validating key user workflows.',
                'Assisted in test planning and estimation activities, ensuring testing efforts were aligned with project timelines and scope.'
            ]
        },
        {
            role: 'Software Testing, Internship',
            company: 'LUMINAR TECHNOLAB, ERNAKULAM',
            period: 'JLY 2024 - JAN 2025',
            description: [
                'Gained practical experience in manual testing by executing test cases and identifying defects.',
                'Learned to analyze requirements and prepare structured test scenarios and documentation.',
                'Developed an understanding of SDLC, STLC, and defect tracking processes.',
                'Performed basic regression and smoke testing to support application quality.'
            ]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.25, delayChildren: 0.1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, x: -60, rotateY: -5 },
        visible: {
            opacity: 1, x: 0, rotateY: 0,
            transition: { type: 'spring', stiffness: 80, damping: 14 }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, x: 80, scale: 0.8 },
        visible: {
            opacity: 1, x: 0, scale: 1,
            transition: { type: 'spring', stiffness: 60, damping: 12, delay: 0.3 }
        }
    };

    return (
        <section id="experience">
            <div className="container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={cardVariants} className="section-title">Experience</motion.h2>

                    <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: '2', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    variants={cardVariants}
                                    className="glass-panel"
                                    style={{ padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'flex-start', cursor: 'default' }}
                                    whileHover={{
                                        y: -8,
                                        boxShadow: '0 15px 40px rgba(240, 147, 251, 0.25)',
                                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                        borderColor: 'var(--accent-quaternary)',
                                        transition: { type: 'spring', stiffness: 300, damping: 20 }
                                    }}
                                >
                                    <motion.div
                                        style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '50%', color: 'var(--accent-tertiary)' }}
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <Briefcase size={24} />
                                    </motion.div>
                                    <div>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                                            {exp.role}
                                            <span className="text-gradient" style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>{exp.period}</span>
                                        </h3>
                                        <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontWeight: 500 }}>{exp.company}</h4>
                                        <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                            {exp.description.map((item, i) => (
                                                <motion.li
                                                    key={i}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: 0.3 + i * 0.08 }}
                                                >
                                                    {item}
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                            variants={imageVariants}
                        >
                            <motion.img
                                src="/testing_2.png"
                                alt="Mobile Application Security Testing"
                                style={{ width: '100%', maxWidth: '400px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 242, 254, 0.2)' }}
                                className="glass-panel"
                                whileHover={{ scale: 1.05, rotate: 2, boxShadow: '0 20px 50px rgba(0, 242, 254, 0.35)' }}
                                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
