import React from 'react';

const Footer = () => {
    return (
        <footer style={{ padding: '2rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
            <p style={{ color: 'var(--text-secondary)' }}>© {new Date().getFullYear()} Ashiq Mohammed P. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
