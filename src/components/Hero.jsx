import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: 'spring', stiffness: 100, damping: 10 }
        }
    };

    return (
        <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '6rem', position: 'relative', overflow: 'hidden' }}>

            {/* Floating Background Elements specific to Hero */}
            <motion.div
                style={{ position: 'absolute', top: '20%', right: '10%', opacity: 0.1, zIndex: 0 }}
                animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
                <div style={{ width: '100px', height: '100px', borderRadius: '20px', background: 'linear-gradient(135deg, var(--accent-primary), transparent)', transform: 'rotate(45deg)' }}></div>
            </motion.div>
            <motion.div
                style={{ position: 'absolute', bottom: '20%', left: '5%', opacity: 0.1, zIndex: 0 }}
                animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
                <div style={{ width: '150px', height: '150px', borderRadius: '50%', background: 'radial-gradient(circle, var(--accent-tertiary), transparent)' }}></div>
            </motion.div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.span variants={itemVariants} className="text-gradient" style={{ display: 'inline-block', fontSize: '1.2rem', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1rem' }}>
                        Hello, I'm
                    </motion.span>

                    <motion.h1
                        variants={itemVariants}
                        style={{ fontSize: '3.5rem', lineHeight: 1.1, margin: '0 0 1rem 0' }}
                        whileHover={{ scale: 1.02, color: 'var(--accent-primary)', transition: { duration: 0.2 } }}
                    >
                        ASHIQ MOHAMMED P
                    </motion.h1>

                    <motion.h2 variants={itemVariants} style={{ fontSize: '2rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        SOFTWARE <span className="text-gradient">TESTER</span>
                    </motion.h2>

                    <motion.p variants={itemVariants} style={{ maxWidth: '600px', fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: '1.8' }}>
                        Detail-oriented QA Engineer with a solid understanding of SDLC, STLC, and Agile methodologies.
                        Committed to ensuring the delivery of reliable, high-quality software experiences.
                    </motion.p>

                    <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1.5rem' }}>
                        <motion.a
                            href="#contact"
                            className="btn-primary"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Contact Me
                        </motion.a>
                        <motion.a
                            href="https://linkedin.com/in/ashiq-mohammed-p"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-secondary"
                            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                            whileTap={{ scale: 0.95 }}
                        >
                            LinkedIn Profile
                        </motion.a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
