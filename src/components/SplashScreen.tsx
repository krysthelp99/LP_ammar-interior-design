
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
    const text = "AMMAR";

    // Total duration reduced to 3 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#3B4033] text-[#FFFFD6]"
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
            <div className="flex gap-2">
                {text.split('').map((letter, index) => (
                    <motion.span
                        key={index}
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            delay: index * 0.3,
                        }}
                        className="text-6xl md:text-9xl font-serif font-bold tracking-tighter inline-block"
                    >
                        {letter}
                    </motion.span>
                ))}
            </div>
        </motion.div>
    );
};

export default SplashScreen;
