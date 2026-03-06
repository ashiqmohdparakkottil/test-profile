import React from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle, Shield, Search } from 'lucide-react';

const About = () => {
    const highlights = [
        { icon: CheckCircle, text: 'Manual & Regression Testing' },
        { icon: Shield, text: 'SDLC & STLC Methodologies' },
        { icon: Search, text: 'Defect Tracking & Analysis' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 12 } }
    };

    return (
        <section id="about" style={{ backgroundColor: 'rgba(10, 10, 20, 0.85)' }}>
            <div className="container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h2 variants={itemVariants} className="section-title">Professional Summary</motion.h2>
                    <div className="glass-panel" style={{ padding: '2.5rem', display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <motion.div variants={itemVariants} style={{ flex: '1', minWidth: '300px', lineHeight: '1.8', fontSize: '1.1rem' }}>
                            <p>
                                Detail-oriented QA Engineer with 8 months of experience in manual testing, test case design, and defect tracking.
                                Skilled in validating requirements, identifying issues, and ensuring the delivery of reliable, high-quality software.
                            </p>
                            <br />
                            <p>
                                Possess a solid understanding of SDLC, STLC, and Agile methodologies, with proven ability to collaborate effectively
                                with development teams to enhance product quality and user experience.
                            </p>

                            {/* Highlight Chips */}
                            <motion.div
                                style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}
                                variants={containerVariants}
                            >
                                {highlights.map((h, i) => (
                                    <motion.div
                                        key={i}
                                        variants={itemVariants}
                                        className="glass-panel"
                                        style={{ padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}
                                        whileHover={{ scale: 1.08, borderColor: 'var(--accent-primary)', boxShadow: '0 0 15px rgba(0, 242, 254, 0.3)' }}
                                    >
                                        <h.icon size={16} color="var(--accent-primary)" />
                                        <span>{h.text}</span>
                                    </motion.div>
                                ))}
                            </motion.div>

                            <motion.a
                                href="/resume.pdf"
                                className="btn-primary"
                                style={{ marginTop: '2rem' }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                variants={itemVariants}
                            >
                                <Download size={20} />
                                Download Resume
                            </motion.a>
                        </motion.div>

                        <motion.div
                            style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}
                            variants={itemVariants}
                        >
                            <motion.img
                                src="/testing_1.png"
                                alt="Software Testing Concept"
                                style={{ width: '100%', maxWidth: '400px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 242, 254, 0.2)' }}
                                whileHover={{ scale: 1.03, boxShadow: '0 15px 40px rgba(240, 147, 251, 0.4)' }}
                                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                            />
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
