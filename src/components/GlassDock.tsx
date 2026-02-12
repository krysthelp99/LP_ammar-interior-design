import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Ruler, Image, MessageSquare } from 'lucide-react';

const MENU_ITEMS = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'services', label: 'Services', icon: Ruler },
    { id: 'projects', label: 'Projects', icon: Image },
    { id: 'contact', label: 'Contact', icon: MessageSquare },
];

const GlassDock = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [navTheme, setNavTheme] = useState<'dark' | 'light'>('dark');

    useEffect(() => {
        const handleScroll = () => {
            // Check finding elements with data-nav-theme
            const sections = document.querySelectorAll('[data-nav-theme]');

            // The dock is located at the bottom of the screen. 
            // We'll check a point roughly where the dock sits: approximate center bottom.
            const checkY = window.innerHeight - 50;

            let foundTheme: 'dark' | 'light' = 'dark'; // Default fallback

            // Iterate reasonably to find the covering section
            for (const section of sections) {
                const rect = section.getBoundingClientRect();
                // Check if the checkY point is within this section's vertical bounds
                if (rect.top <= checkY && rect.bottom >= checkY) {
                    const theme = section.getAttribute('data-nav-theme');
                    if (theme === 'light' || theme === 'dark') {
                        foundTheme = theme;
                        break; // Found the top-most section at this position (dom order usually matches if not overlapping weirdly)
                    }
                }
            }

            setNavTheme(foundTheme);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const springConfig = { type: "spring", stiffness: 300, damping: 30 };

    // Determine colors
    // 'dark' theme section -> Icons should be White (#FFFFFF)
    // 'light' theme section -> Icons should be Ammar Green (#1E2B24)
    const activeColor = navTheme === 'dark' ? '#FFFFFF' : '#1E2B24';
    const inactiveOpacity = navTheme === 'dark' ? 'opacity-60' : 'opacity-60'; // Keep opacity logic or just adjust color

    return (
        <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[1000] bottom-nav-dock">
            <motion.div
                layout
                className="flex items-center gap-2 p-2 bg-[#FFFFD6]/5 backdrop-blur-[10px] border border-[#FFFFD6]/20 rounded-full shadow-2xl overflow-hidden"
                transition={springConfig}
            >
                {MENU_ITEMS.map((item, index) => {
                    const Icon = item.icon;
                    const isHovered = hoveredIndex === index;

                    return (
                        <motion.a
                            key={item.id}
                            href={`#${item.id}`}
                            layout
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className="relative flex items-center gap-3 px-4 py-3 rounded-full transition-colors group no-underline"
                            transition={springConfig}
                        >
                            {/* Highlight Capsule */}
                            {isHovered && (
                                <motion.div
                                    layoutId="nav-highlight"
                                    className="absolute inset-0 bg-[#E8EEDF]/20 rounded-full z-0"
                                    initial={false}
                                    transition={springConfig}
                                />
                            )}

                            <div className="relative z-10 flex items-center gap-3">
                                <Icon
                                    size={20}
                                    style={{
                                        color: activeColor,
                                        transition: 'color 0.3s ease-in-out'
                                    }}
                                    className={`transition-colors duration-300 ${!isHovered ? 'opacity-60' : 'opacity-100'}`}
                                />

                                <AnimatePresence mode="popLayout" initial={false}>
                                    {isHovered && (
                                        <motion.span
                                            initial={{ opacity: 0, width: 0, x: -10 }}
                                            animate={{ opacity: 1, width: 'auto', x: 0 }}
                                            exit={{ opacity: 0, width: 0, x: -10 }}
                                            transition={springConfig}
                                            style={{ color: activeColor }}
                                            className="text-xs font-bold uppercase tracking-widest overflow-hidden whitespace-nowrap"
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.a>
                    );
                })}

                {/* Divider */}
                <div className="w-[1px] h-6 bg-[#FFFFD6]/20 mx-1" />

                {/* GET QUOTE Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-[#F5F5DC] text-[#3B4033] font-bold uppercase tracking-widest text-[10px] rounded-full shadow-lg"
                    transition={springConfig}
                >
                    Get Quote
                </motion.button>
            </motion.div>
        </nav>
    );
};

export default GlassDock;
