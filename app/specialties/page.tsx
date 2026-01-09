"use client";

import Navbar from "@/components/Navbar";
import Specialties from "@/components/Specialties";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Briefcase, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SpecialtiesPage() {
    return (
        <div className="min-h-screen bg-zinc-50" dir="rtl">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Page Header */}
                    <div className="text-center mb-20 relative">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 text-primary font-black italic mb-6 shadow-sm border border-primary/5"
                        >
                            <Briefcase size={20} />
                            اكتشف مستقبلك المهني
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-black text-zinc-900 mb-8 italic"
                        >
                            تخصصاتنا <span className="text-primary underline underline-offset-8">الأكاديمية</span> 🎓
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-zinc-500 font-bold max-w-3xl mx-auto leading-relaxed italic"
                        >
                            برامج تدريبية معتمدة وموجهة بالكامل نحو الجانب العملي لتجهيزك لسوق العمل فور التخرج.
                        </motion.p>
                    </div>

                    {/* Integrated Specialties Component */}
                    <div className="bg-white rounded-[4rem] p-12 shadow-2xl shadow-zinc-200 border border-zinc-100 overflow-hidden relative mb-20">
                        <Specialties />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    </div>

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-zinc-900 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden"
                    >
                        <div className="relative z-10 text-right">
                            <h3 className="text-3xl font-black mb-4 italic">هل اخترت تخصصك المناسب؟</h3>
                            <p className="text-zinc-400 font-bold max-w-md">يمكنك البدء فوراً بالتسجيل في الدورة القادمة وضمان مقعدك في أكاديمية بدر.</p>
                        </div>
                        <Link
                            href="/register"
                            className="relative z-10 px-12 py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/30 hover:bg-primary-hover hover:scale-105 transition-all text-xl flex items-center gap-3"
                        >
                            سجل الآن مجاناً
                            <ArrowLeft className="w-6 h-6" />
                        </Link>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                    </motion.div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
