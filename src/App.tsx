import React, { useState } from 'react';
import LiquidHero from './components/LiquidHero';
import GlassDock from './components/GlassDock';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import Testimonials from './components/Testimonials';
import SplashScreen from './components/SplashScreen';
import BookConsultation from './components/BookConsultation';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className="bg-[#3B4033] min-h-screen text-[#FFFFD6] selection:bg-[#FFFFD6] selection:text-[#3B4033]">


            <GlassDock />
            <main>
                <LiquidHero />
                <div id="home" className="absolute top-0 left-0 w-full h-1" />
                <div id="about" /> <AboutUs />
                <div id="services" /> <Services />
                <div id="projects" /> <ThemeAccordion />
                <Testimonials />
                <div id="contact" /> <BookConsultation />
            </main>
            <Footer />
            <AnimatePresence>
                {isLoading && (
                    <SplashScreen onComplete={() => setIsLoading(false)} />
                )}
            </AnimatePresence>
        </div>
    );
};

const ThemeAccordion = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);
    const themes = [
        { name: 'Modern Luxury', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800' },
        { name: 'Industrial', image: 'https://images.unsplash.com/photo-1692610845224-1995979c3001?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { name: 'Scandi', image: 'https://images.unsplash.com/photo-1595521624992-48a59aef95e3?auto=format&fit=crop&q=80&w=800' },
        { name: 'Wabi-Sabi', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800' },
        { name: 'Japandi', image: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8amFwYW5kaSUyMGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fHww' },
        { name: 'Minimalist', image: 'https://images.unsplash.com/photo-1668026694348-b73c5eb5e299?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
        { name: 'Bohemian', image: 'https://images.unsplash.com/photo-1769501203628-0520479aef53?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' }
    ];

    return (
        <section data-nav-theme="dark" className="py-24 px-6 md:px-12 bg-[#3B4033]">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#FFFFD6]">Choose Your Theme</h2>
            </div>
            <div className="flex flex-col md:flex-row gap-4 h-[600px]">
                {themes.map((theme, i) => {
                    const isActive = activeIndex === i;

                    return (
                        <motion.div
                            key={theme.name}
                            layout
                            onClick={() => setActiveIndex(isActive ? null : i)}
                            onHoverStart={() => setActiveIndex(i)}
                            className={`group relative flex-1 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden rounded-3xl cursor-pointer
                                ${isActive ? 'flex-[4]' : 'flex-1'}
                            `}
                        >
                            <div className={`absolute inset-0 bg-black/40 transition-colors z-10 ${isActive ? 'bg-black/20' : 'group-hover:bg-black/20'}`} />
                            <div
                                className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 ${isActive ? 'scale-110' : 'scale-100 group-hover:scale-110'}`}
                                style={{ backgroundImage: `url(${theme.image})` }}
                            />
                            <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 text-[#F9F8F6]">
                                <h3 className={`text-2xl font-bold uppercase origin-left transition-transform ${isActive ? 'scale-125' : 'group-hover:scale-125'}`}>{theme.name}</h3>
                                <p className={`transition-all delay-100 max-w-xs text-sm transform ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'}`}>
                                    Bespoke excellence for modern dwellers who seek perfection.
                                </p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};



const Footer = () => (
    <footer data-nav-theme="dark" className="py-24 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            <div className="col-span-2">
                <h2 className="text-6xl font-serif font-bold tracking-tighter">AMMAR</h2>
                <p className="text-[#FFFFD6]/40 mt-4 max-w-xs font-serif italic text-lg tracking-wider">Architectural Interior Design since 2018.</p>
            </div>
            <div>
                <h4 className="text-[#A9AF7E] text-xs uppercase tracking-[0.3em] font-bold mb-6">Contact</h4>
                <ul className="flex flex-col gap-4 text-sm font-medium">
                    <li>hello@ammar.design</li>
                    <li>+60 12 345 6789</li>
                </ul>
            </div>
            <div>
                <h4 className="text-[#A9AF7E] text-xs uppercase tracking-[0.3em] font-bold mb-6">Office</h4>
                <p className="text-sm font-medium leading-relaxed">Miri, Sarawak,<br />Malaysia</p>
            </div>
        </div>
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-[20vw] font-bold text-white/[0.02] pointer-events-none select-none">
            AMMAR
        </div>
    </footer>
);

export default App;
