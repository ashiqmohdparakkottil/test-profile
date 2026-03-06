import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skillsList = [
        'Manual Testing',
        'Regression Testing',
        'Smoke Testing',
        'Sanity Testing',
        'Test Case Preparation',
        'Test Scenario Design',
        'Bug Reporting & Defect Tracking',
        'Cross-Browser Testing',
        'UAT Testing',
        'Exploratory Testing',
        'Test Planning',
        'Jira',
        'MOBSF (Mobile Security Testing)',
        'Analytical Thinking',
        'Problem Solving',
        'Team Collaboration',
        'Time Management'
    ];

    return (
        <section id="skills" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">Skills</h2>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                        {skillsList.map((skill, index) => {
                            // Alternate directions and rotations for entrance
                            const initialY = index % 2 === 0 ? 40 : -40;
                            const initialX = index % 3 === 0 ? 40 : (index % 3 === 1 ? -40 : 0);
                            const initialRot = index % 2 === 0 ? 15 : -15;

                            return (
                                <motion.div
                                    key={index}
                                    className="glass-panel"
                                    style={{ padding: '0.8rem 1.5rem', fontWeight: 500, color: 'var(--text-primary)', cursor: 'default' }}
                                    whileHover={{
                                        scale: 1.15,
                                        rotate: index % 2 === 0 ? -5 : 5,
                                        y: -8,
                                        backgroundColor: 'rgba(240, 147, 251, 0.2)',
                                        color: 'var(--accent-tertiary)',
                                        borderColor: 'var(--accent-tertiary)',
                                        boxShadow: '0 0 25px rgba(240, 147, 251, 0.6)',
                                        transition: { type: 'spring', stiffness: 300, damping: 15 }
                                    }}
                                    initial={{ opacity: 0, y: initialY, x: initialX, rotate: initialRot, scale: 0.5 }}
                                    whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0, scale: 1 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 100,
                                        damping: 12,
                                        delay: index * 0.05
                                    }}
                                >
                                    {skill}
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
