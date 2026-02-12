
import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, CheckCircle } from 'lucide-react';

const features = [
    {
        title: 'Bespoke Excellence',
        description: 'Tailored designs that reflect your unique personality and lifestyle.',
        icon: Star
    },
    {
        title: 'Local Expertise',
        description: 'Deep understanding of Malaysian architecture and climate.',
        icon: MapPin
    },
    {
        title: 'Precision Execution',
        description: 'Flawless project management from concept to completion.',
        icon: CheckCircle
    }
];

const AboutUs = () => {
    return (
        <section data-nav-theme="light" className="py-24 px-6 md:px-12 bg-[#F9F8F6] text-[#1A1A1A]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Side: Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative order-2 lg:order-1 h-[600px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl"
                >
                    <img
                        src="https://images.squarespace-cdn.com/content/v1/5a68b59732601e2cb12ed595/1520275407268-XQPU2Q43BH4RPMMZ484P/_DZ24216.jpg?format=2500w"
                        alt="Minimalist Sun-drenched Living Room"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </motion.div>

                {/* Right Side: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="order-1 lg:order-2"
                >
                    <div className="mb-10">
                        <h3 className="text-[#A9AF7E] font-serif text-3xl md:text-4xl italic mb-4">
                            Our Mission
                        </h3>
                        <h2 className="text-4xl md:text-5xl font-['Montserrat'] font-bold text-[#1A1A1A] leading-tight mb-6">
                            Crafting Spaces That Tell Your Story
                        </h2>
                        <p className="text-[#1A1A1A]/70 text-lg leading-relaxed font-['DM_Sans']">
                            At Ammar Interior Design, we believe your home should be a reflection of who you are. We blend modern organic aesthetics with functional minimalism to create sanctuaries that elevate your daily life.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                className="flex items-start p-6 bg-white rounded-xl shadow-sm border border-[#1A1A1A]/5 hover:shadow-md transition-shadow"
                            >
                                <div className="p-3 bg-[#A9AF7E]/10 rounded-full text-[#A9AF7E] mr-4 shrink-0">
                                    <feature.icon strokeWidth={1.5} size={24} />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold text-[#1A1A1A] font-['Montserrat'] mb-1">
                                        {feature.title}
                                    </h4>
                                    <p className="text-[#1A1A1A]/60 text-sm font-['DM_Sans']">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutUs;
