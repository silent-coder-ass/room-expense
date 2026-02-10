import React, { useState, useEffect } from 'react';

const CreditMessage = () => {
    const [visible, setVisible] = useState(true);
    const [mounted, setMounted] = useState(true);

    useEffect(() => {
        // Disappear after 3 seconds
        const timer = setTimeout(() => {
            setVisible(false);
            // Unmount after fade out animation (500ms)
            setTimeout(() => setMounted(false), 500);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    if (!mounted) return null;

    return (
        <div
            className={`fixed bottom-24 left-1/2 transform -translate-x-1/2 z-[60] 
            transition-all duration-500 ease-out pointer-events-none
            ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
            `}
        >
            <div className="bg-white/90 backdrop-blur-sm shadow-lg border border-gray-100 rounded-2xl px-6 py-3 text-center">
                <p className="text-[10px] text-gray-500 font-medium tracking-wide uppercase mb-0.5">
                    This website is designed by
                </p>
                <p className="text-sm font-bold text-gray-800 tracking-wider">
                    SANUWAR HUSSAIN
                </p>
            </div>
        </div>
    );
};

export default CreditMessage;
