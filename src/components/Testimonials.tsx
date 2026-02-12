
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const testimonials = [
    {
        quote: "Ammar transformed our Miri home into a minimalist sanctuary. Their eye for 'Modern Organic' detail is unmatched.",
        author: "Sarah Jenkins",
        location: "Miri",
        rating: 5
    },
    {
        quote: "Professional, tech-forward, and culturally resonant. They understood exactly how to blend modern tech vibes with our Sarawak heritage.",
        author: "David Chen",
        location: "Sarawak",
        rating: 5
    },
    {
        quote: "The 3D visualizations were so accurate, it felt like walking through our new office before the first stone was laid.",
        author: "Marcus Thorne",
        location: "Kuala Lumpur",
        rating: 5
    },
    {
        quote: "Every corner of our home now tells a story. The custom millwork is simply breathtaking.",
        author: "Elena Rodriguez",
        location: "Kota Kinabalu",
        rating: 5
    },
    {
        quote: "A seamless renovation experience from start to finish. Highly recommended for anyone looking for premium design.",
        author: "James Wilson",
        location: "Kuching",
        rating: 5
    },
    {
        quote: "They perfectly captured the Japandi aesthetic we wanted. It feels calm, open, and incredibly stylish.",
        author: "Aisha Khalid",
        location: "Miri",
        rating: 5
    }
];

const brands = [
    "IKEA", "Jotun", "Philips Hue", "Kohler", "H&M Home",
    "IKEA", "Jotun", "Philips Hue", "Kohler", "H&M Home",
    "IKEA", "Jotun", "Philips Hue", "Kohler", "H&M Home",
    "IKEA", "Jotun", "Philips Hue", "Kohler", "H&M Home"
];

const Testimonials = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === 'left' ? -current.offsetWidth / 2 : current.offsetWidth / 2;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section data-nav-theme="dark" className="py-24 px-6 md:px-12 bg-[#3B4033] text-[#FFFFD6] overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <p className="text-[#A9AF7E] uppercase tracking-[0.2em] text-sm font-['DM_Sans'] font-medium mb-4">
                        Voices of our Clients
                    </p>
                    <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond'] font-bold text-[#FFFFD6]">
                        Why Choose Ammar
                    </h2>
                </div>

                {/* Carousel Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar cursor-grab active:cursor-grabbing"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            className="min-w-[85vw] md:min-w-[45vw] lg:min-w-[35vw] snap-center"
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="bg-[#F9F8F6] text-[#1A1A1A] p-10 md:p-12 rounded-[24px] h-full flex flex-col justify-between relative group hover:shadow-2xl hover:shadow-[#1A1A1A]/20 transition-all duration-300">
                                {/* Quote Icon */}
                                <div className="absolute top-10 right-10 opacity-10">
                                    <Quote size={80} className="fill-[#1A1A1A]" />
                                </div>

                                <div className="relative z-10">
                                    <div className="flex gap-1 mb-8">
                                        {[...Array(item.rating)].map((_, i) => (
                                            <Star key={i} size={16} className="fill-[#A9AF7E] text-[#A9AF7E]" />
                                        ))}
                                    </div>
                                    <blockquote className="text-2xl md:text-3xl font-serif leading-snug mb-8 relative">
                                        "{item.quote}"
                                    </blockquote>
                                </div>

                                <div className="flex items-center justify-between mt-auto relative z-10">
                                    <div>
                                        <h4 className="font-bold font-['Montserrat'] text-lg">{item.author}</h4>
                                        <p className="text-[#8E8E93] text-sm font-['DM_Sans']">{item.location}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Extra padding item to allow last card to scroll into view with peek */}
                    <div className="min-w-[5vw] snap-center" aria-hidden="true" />
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-end gap-4 mt-8 mb-24">
                    <button
                        onClick={() => scroll('left')}
                        className="w-14 h-14 rounded-full border border-[#FFFFD6]/20 bg-[#3B4033] text-[#FFFFD6] flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                        aria-label="Previous testimonial"
                    >
                        <ArrowLeft size={24} strokeWidth={1.5} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-14 h-14 rounded-full border border-[#FFFFD6]/20 bg-[#3B4033] text-[#FFFFD6] flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                        aria-label="Next testimonial"
                    >
                        <ArrowRight size={24} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Partners & Suppliers Section */}
                <div className="border-t border-[#FFFFD6]/10 pt-16">
                    <div className="text-center mb-12">
                        <p className="text-[#A9AF7E] uppercase tracking-[0.2em] text-sm font-bold">
                            Quality Products We Trust
                        </p>
                    </div>

                    <div className="overflow-hidden w-full mask-linear-fade">
                        <motion.div
                            className="flex items-center gap-16 md:gap-24 w-max px-4"
                            animate={{ x: "-50%" }}
                            transition={{
                                duration: 30,
                                ease: "linear",
                                repeat: Infinity,
                                repeatType: "loop"
                            }}
                        >
                            {brands.map((brand, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ opacity: 1, scale: 1.1, textShadow: "0 0 8px rgba(255, 255, 214, 0.5)" }}
                                    className="text-[#FFFFD6] text-xl md:text-2xl font-bold font-['Montserrat'] tracking-wide cursor-default transition-all duration-300 opacity-60 hover:opacity-100 whitespace-nowrap"
                                >
                                    {brand}
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
