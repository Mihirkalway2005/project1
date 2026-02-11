"use client";

import { motion } from "framer-motion";
import { Send, Github, Twitter, Linkedin } from "lucide-react";

export const Contact = () => {
    return (
        <section className="py-32 relative z-10 px-6">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-brand-gray/50 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl relative overflow-hidden"
                >
                    {/* Glow Effect */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-violet/20 blur-[100px] pointer-events-none" />

                    <div className="grid md:grid-cols-2 gap-12 relative z-10">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-4">Get in Touch</h2>
                            <p className="text-white/50 mb-8">Have questions? Ready to lock in? Drop us a line.</p>

                            <div className="flex gap-4">
                                {[Github, Twitter, Linkedin].map((Icon, i) => (
                                    <div key={i} className="p-3 bg-white/5 rounded-full hover:bg-white/20 transition-colors cursor-pointer text-white/70 hover:text-white">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <form className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-brand-violet transition-colors"
                                />
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-brand-violet transition-colors"
                                />
                            </div>
                            <div>
                                <textarea
                                    placeholder="Message"
                                    rows={4}
                                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-brand-violet transition-colors resize-none"
                                />
                            </div>
                            <button className="w-full bg-brand-violet text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-indigo transition-all">
                                Send Message
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
