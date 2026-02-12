import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BookConsultation = () => {
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [currentMonth, setCurrentMonth] = useState(new Date(2026, 1)); // February 2026

    // Mock availability (e.g., weekdays are available)
    const isAvailable = (day: number) => {
        // Just a simple mock logic: even days are available for demo
        return day % 2 === 0 || day % 3 === 0;
    };

    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const padding = Array.from({ length: firstDay }, (_, i) => i);

    const timeSlots = ['10:00 AM', '11:30 AM', '2:00 PM', '4:00 PM'];

    return (
        <section data-nav-theme="light" className="py-24 px-6 md:px-12 bg-[#F9F8F6]">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Left Column: Text */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="flex flex-col items-start"
                >
                    <span className="text-[#A9AF7E] tracking-[0.4em] text-xs uppercase font-bold">Booking</span>
                    <h2 className="text-4xl md:text-6xl font-bold leading-tight mt-6 text-[#1A1A1A]">
                        GET A FREE <br />CONSULTATION & <br /> ESTIMATION COST
                    </h2>
                    <p className="text-[#1A1A1A]/70 mt-8 text-lg max-w-lg">
                        Choose a date that works for you to meet with our design experts.
                    </p>
                </motion.div>

                {/* Right Column: Calendar & Button */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-8"
                >
                    {/* Calendar Component */}
                    <div className="bg-white rounded-3xl p-8 shadow-xl border border-black/5">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold text-[#1A1A1A]">
                                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </h3>
                            <div className="flex gap-2">
                                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-[#1A1A1A]/60">
                                    <ChevronLeft size={20} />
                                </button>
                                <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-[#1A1A1A]/60">
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-7 gap-2 mb-2 text-center">
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <span key={day} className="text-xs font-bold text-[#A9AF7E] uppercase tracking-wider">
                                    {day}
                                </span>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-2">
                            {padding.map(i => (
                                <div key={`pad-${i}`} />
                            ))}
                            {days.map(day => {
                                const available = isAvailable(day);
                                const isSelected = selectedDate === day;

                                return (
                                    <button
                                        key={day}
                                        disabled={!available}
                                        onClick={() => {
                                            setSelectedDate(day);
                                            setSelectedTime(null); // Reset time when date changes
                                        }}
                                        className={`
                                            aspect-square rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200
                                            ${isSelected
                                                ? 'bg-[#A9AF7E] text-white shadow-lg shadow-[#A9AF7E]/30 scale-110'
                                                : available
                                                    ? 'hover:bg-[#A9AF7E]/20 text-[#1A1A1A] cursor-pointer'
                                                    : 'text-gray-300 cursor-not-allowed'
                                            }
                                        `}
                                    >
                                        {day}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-6 flex items-center gap-4 text-sm text-[#1A1A1A]/60 border-b border-black/5 pb-6 mb-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#A9AF7E]" />
                                <span>Selected</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border border-gray-300" />
                                <span>Available</span>
                            </div>
                        </div>

                        {/* Time Slots - Appears when Date is Selected */}
                        {selectedDate && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                transition={{ duration: 0.4 }}
                                className="overflow-hidden"
                            >
                                <h4 className="text-sm font-bold uppercase tracking-widest text-[#1A1A1A]/60 mb-4">Select Time</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {timeSlots.map((time) => (
                                        <button
                                            key={time}
                                            onClick={() => setSelectedTime(time)}
                                            className={`
                                                py-3 px-4 rounded-xl text-sm font-bold border transition-all duration-200
                                                ${selectedTime === time
                                                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                                                    : 'bg-white text-[#1A1A1A] border-gray-200 hover:border-[#1A1A1A] hover:bg-gray-50'
                                                }
                                            `}
                                        >
                                            {time}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Schedule Button - Moved Here */}
                    <button
                        className={`
                            px-10 py-5 border border-[#1A1A1A] rounded-full uppercase text-sm font-bold tracking-widest transition-all duration-300 w-full md:w-auto self-start
                            ${selectedDate && selectedTime
                                ? 'bg-[#1A1A1A] text-[#F9F8F6] hover:bg-[#3B4033] shadow-lg hover:shadow-xl'
                                : 'bg-transparent text-[#1A1A1A]/40 border-[#1A1A1A]/20 cursor-not-allowed'
                            }
                        `}
                        disabled={!selectedDate || !selectedTime}
                    >
                        Confirm Schedule
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default BookConsultation;
