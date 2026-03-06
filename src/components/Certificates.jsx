import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Certificates = () => {
    const certs = [
        'UNIVERSITY OF CALICUT',
        'SOFTWARE TESTING INTERNSHIP CERTIFICATE',
        'NACTET SOFTWARE TESTING CERTIFICATE'
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.15 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, x: -80, rotate: -3 },
        visible: {
            opacity: 1, x: 0, rotate: 0,
            transition: { type: 'spring', stiffness: 80, damping: 14 }
        }
    };

    return (
        <section id="certificates" style={{ backgroundColor: 'rgba(10, 10, 20, 0.85)', paddingBottom: '8rem' }}>
            <div className="container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                >
                    <motion.h2 variants={cardVariants} className="section-title">Certificates</motion.h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
                        {certs.map((cert, index) => (
                            <motion.div
                                key={index}
                                variants={cardVariants}
                                className="glass-panel"
                                style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', cursor: 'default', position: 'relative', overflow: 'hidden' }}
                                whileHover={{
                                    x: 15,
                                    borderColor: 'var(--accent-tertiary)',
                                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                    boxShadow: '0 8px 30px rgba(240, 147, 251, 0.35)',
                                    transition: { type: 'spring', stiffness: 300, damping: 20 }
                                }}
                            >
                                {/* Animated left accent bar */}
                                <motion.div
                                    style={{
                                        position: 'absolute', left: 0, top: 0,
                                        width: '4px', height: '100%',
                                        background: 'linear-gradient(to bottom, var(--accent-tertiary), var(--accent-quaternary))',
                                        borderRadius: '4px 0 0 4px'
                                    }}
                                    initial={{ scaleY: 0 }}
                                    whileInView={{ scaleY: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + index * 0.15, duration: 0.4 }}
                                />
                                <motion.div
                                    style={{ background: 'rgba(240, 147, 251, 0.1)', padding: '0.8rem', borderRadius: '50%', color: 'var(--accent-tertiary)', flexShrink: 0 }}
                                    whileHover={{ rotate: 360, scale: 1.2 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <Award size={24} />
                                </motion.div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>{cert}</h3>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Certificates;
