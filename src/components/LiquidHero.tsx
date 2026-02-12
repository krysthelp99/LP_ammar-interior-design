import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const IMAGES = [
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop', // Modern Luxury Living Room
    'https://images.unsplash.com/photo-1616489953149-938ce1057422?q=80&w=1974&auto=format&fit=crop', // Elegant Bedroom
    'https://images.unsplash.com/photo-1556911220-e152748a7315?q=80&w=2070&auto=format&fit=crop', // Minimalist Kitchen
    'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=2070&auto=format&fit=crop', // Luxury Master Suite
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop', // Modern Chic
    'https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?q=80&w=2000&auto=format&fit=crop', // Luxury Bath
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2000&auto=format&fit=crop', // Modern Office
];

const LiquidHero = () => {
    const [currentIdx, setCurrentIdx] = useState(0);

    // Slideshow Logic - Faster pace
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIdx((prev: number) => (prev + 1) % IMAGES.length);
        }, 3500);
        return () => clearInterval(timer);
    }, []);

    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const scale = useTransform(scrollY, [0, 400], [1, 1.1]);

    return (
        <section data-nav-theme="dark" className="relative h-screen w-full flex items-center overflow-hidden bg-[#3D4430]">
            {/* Background Slideshow */}
            <div className="absolute inset-0 z-0">
                {IMAGES.map((img, i) => (
                    <motion.div
                        key={img}
                        initial={{ opacity: 0 }}
                        animate={{
                            opacity: i === currentIdx ? 1 : 0,
                            scale: i === currentIdx ? 1.05 : 1
                        }}
                        transition={{
                            opacity: { duration: 2.5, ease: "easeInOut" },
                            scale: { duration: 10, ease: "linear" }
                        }}
                        style={{ backgroundImage: `url(${img})` }}
                        className="absolute inset-0 bg-cover bg-center"
                    />
                ))}
            </div>

            {/* Gradient Overlay Layer */}
            <div
                className="absolute inset-0 z-10"
                style={{
                    background: 'linear-gradient(to right, rgba(61, 68, 48, 0.85) 0%, rgba(61, 68, 48, 0.4) 100%)'
                }}
            />

            {/* Content Layer */}
            <div className="container mx-auto px-6 md:px-12 z-20">
                <motion.div
                    style={{ opacity, scale }}
                    className="flex flex-col items-start gap-8"
                >
                    <div className="max-w-4xl">
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            className="text-white text-5xl md:text-8xl font-bold font-sans leading-[1.1] tracking-tight"
                            style={{ textShadow: '2px 4px 12px rgba(0,0,0,0.4)' }}
                        >
                            LUXURY <br />
                            <span className="text-[#A9AF7E]">INTERIOR</span> <br />
                            REDEFINED
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="text-white/80 text-base md:text-lg mt-6 max-w-xl font-medium tracking-wide"
                        >
                            Bespoke architectural solutions for the modern home.
                            Transforming your vision into a living masterpiece with
                            unmatched precision and elegance.
                        </motion.p>
                    </div>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{
                            backgroundColor: "#A9AF7E",
                            color: "#FFFFFF",
                            scale: 1.05
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="px-8 py-4 bg-transparent border-2 border-[#A9AF7E] text-[#A9AF7E] font-bold uppercase tracking-[0.15em] text-xs rounded-[50px] transition-all duration-300 shadow-lg hover:shadow-[#A9AF7E]/20"
                    >
                        Get A Free Cost Estimation
                    </motion.button>
                </motion.div>
            </div>

            {/* Decorative Element - Semi-visible brand watermark positioned top right */}
            <div className="absolute top-12 right-12 z-20 opacity-10 pointer-events-none select-none hidden md:block text-right">
                <h2 className="text-white text-[8vw] font-bold leading-none tracking-tighter">AMMAR</h2>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-12 z-20 flex items-center gap-4 text-white/40 uppercase text-[10px] tracking-[0.3em]"
            >
                <div className="w-12 h-[1px] bg-white/40" />
                <span>Scroll to explore</span>
            </motion.div>
        </section>
    );
};

export default LiquidHero;
