"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 -z-10 w-full h-[800px] bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
            <div className="absolute top-20 left-1/4 -z-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 border border-primary/20">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        فتَحنا باب التسجيل للدفعة الجديدة
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 leading-[1.1] mb-6">
                        مستقبلك يبدأ في <br />
                        <span className="text-primary italic">أكاديمية بدر</span>
                    </h1>

                    <p className="text-xl text-zinc-600 leading-relaxed mb-8 max-w-lg">
                        نؤهلك لتكون "مساعد خدمات صحية" محترف بشهادات معتمدة وخبرة عملية في أكبر المستشفيات. مع د. محمود صبحي، طريقك للنجاح مضمون.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Link
                            href="/register"
                            className="px-8 py-4 rounded-2xl bg-primary text-white font-bold text-lg hover:bg-primary-hover shadow-xl shadow-primary/30 transition-all hover:scale-105 flex items-center gap-2"
                        >
                            سجل بياناتك الآن
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/specialties"
                            className="px-8 py-4 rounded-2xl bg-white text-zinc-900 font-bold text-lg border-2 border-zinc-100 hover:border-zinc-200 transition-all flex items-center gap-2"
                        >
                            عرض التخصصات
                        </Link>
                    </div>

                    <div className="mt-10 flex items-center gap-6">
                        <div className="flex -space-x-3 space-x-reverse">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-zinc-200" />
                            ))}
                        </div>
                        <p className="text-sm text-zinc-500">
                            <span className="font-bold text-zinc-900">+500 طالب </span>
                            تخرجوا وبدأوا حياتهم المهنية
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="aspect-[4/5] bg-gradient-to-br from-primary to-indigo-600 rounded-[2rem] overflow-hidden shadow-2xl relative">
                        {/* Main Image placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl">
                            [صورة تدريب عملي]
                        </div>

                        {/* Overlay Info Card */}
                        <div className="absolute bottom-6 right-6 left-6 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-white">
                            <div className="flex items-center gap-3 mb-3">
                                <CheckCircle2 className="text-green-400" />
                                <span className="font-bold">تغيير المسمى الوظيفي</span>
                            </div>
                            <p className="text-sm text-zinc-200">
                                إلى مساعد خدمات صحية أو معاون صحي في البطاقة الشخصية
                            </p>
                        </div>
                    </div>

                    {/* Floating Element */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-3xl shadow-2xl p-4 flex flex-col items-center justify-center rotate-12 border border-zinc-100 hidden lg:flex">
                        <div className="text-primary font-bold text-3xl">100%</div>
                        <div className="text-[10px] text-zinc-500 font-medium text-center">تدريب مستمر</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
