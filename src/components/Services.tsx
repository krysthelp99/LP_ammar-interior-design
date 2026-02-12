
import React from 'react';
import { motion } from 'framer-motion';
import { LayoutTemplate, Palette, Sparkles, Hammer, Lightbulb, Monitor } from 'lucide-react';

const services = [
    {
        title: 'Space Planning',
        description: [
            'Optimized floor plans',
            '2D & 3D layout visualization',
            'Flow & functionality analysis'
        ],
        icon: LayoutTemplate,
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=600'
    },
    {
        title: 'Concept & Mood Boarding',
        description: [
            'Bespoke visual identity',
            'Curated material palettes',
            'Style & aesthetic direction'
        ],
        icon: Palette,
        image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=600'
    },
    {
        title: 'Full-Service Design',
        description: [
            'End-to-end project capability',
            'Contractor coordination',
            'Procurement & installation'
        ],
        icon: Sparkles,
        image: '/hero_luxury_living_room.png'
    },
    {
        title: 'Custom Millwork',
        description: [
            'Tailored cabinetry design',
            'Built-in furniture solutions',
            'Detailed technical drawings'
        ],
        icon: Hammer,
        image: '/cabinet_detail.png'
    },
    {
        title: 'Lighting Design',
        description: [
            'Atmospheric lighting plans',
            'Task & accent integration',
            'Fixture selection & sourcing'
        ],
        icon: Lightbulb,
        image: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&q=80&w=600'
    },
    {
        title: 'Virtual E-Design',
        description: [
            'Remote design consultations',
            'Digital shopping lists',
            'Self-paced implementation'
        ],
        icon: Monitor,
        image: '/virtual_edesign.png'
    }
];

const Services = () => {
    return (
        <section data-nav-theme="light" className="py-24 px-6 md:px-12 bg-[#F9F8F6]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <p className="text-[#8E8E93] uppercase tracking-[0.2em] text-sm font-bold mb-4">Our Expertise</p>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#1A1A1A]">
                        Our Services
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative h-[450px] rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                        >
                            {/* Background Image & Overlay */}
                            <div className="absolute inset-0">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/95 via-[#1A1A1A]/70 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                            </div>

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-end p-8 z-10">
                                <div className="w-14 h-14 mb-6 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#FFFFD6] group-hover:bg-[#FFFFD6] group-hover:text-[#3B4033] transition-colors duration-300">
                                    <service.icon strokeWidth={1.5} size={28} />
                                </div>

                                <h3 className="text-2xl font-bold text-[#FFFFD6] mb-4 font-serif">
                                    {service.title}
                                </h3>

                                <ul className="space-y-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                                    {service.description.map((item, idx) => (
                                        <li key={idx} className="flex items-start text-[#FFFFD6] text-sm font-medium leading-relaxed">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#A9AF7E] mt-2 mr-3 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
