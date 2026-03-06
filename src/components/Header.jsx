import React from 'react';

const Header = () => {
    return (
        <header className="glass-panel" style={{ position: 'fixed', top: '1rem', left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: '1000px', zIndex: 100, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                <span className="text-gradient">AM</span>
            </div>
            <nav>
                <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
                    <li><a href="#about" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>About</a></li>
                    <li><a href="#experience" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Experience</a></li>
                    <li><a href="#skills" style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>Skills</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;
