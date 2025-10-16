import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="w-full text-center py-4 mt-8">
            <p className="text-sm opacity-50">© {new Date().getFullYear()} TXA. All Rights Reserved.</p>
        </footer>
    );
};

export default Footer;