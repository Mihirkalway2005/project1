"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
    { label: "Hours Saved / Week", value: "12+" },
    { label: "Efficiency Boost", value: "35%" },
    { label: "User Satisfaction", value: "99%" },
];

export const Metrics = () => {
    return (
        <section className="py-20 relative z-10 border-y border-white/5 bg-black/50 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                {stats.map((s, i) => (
                    <div key={i}>
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2, type: "spring" }}
                            className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-2 tracking-tighter"
                        >
                            {s.value}
                        </motion.div>
                        <p className="text-white/40 font-medium uppercase tracking-widest text-sm">{s.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};
