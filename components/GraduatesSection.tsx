"use client";

import { motion } from "framer-motion";
import { Play, Award, Star, Quote, ExternalLink, Camera } from "lucide-react";
import { useState } from "react";

const graduates = [
    {
        id: 1,
        name: "أحمد حسن",
        specialty: "تمريض عام",
        year: "دفعة 2023",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
        quote: "بفضل التدريب المكثف في أكاديمية بدر، أعمل الآن في أرقى المستشفيات الحكومية.",
        videoUrl: "#"
    },
    {
        id: 2,
        name: "سارة محمود",
        specialty: "رعاية مسنين",
        year: "دفعة 2022",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400",
        quote: "الأكاديمية وفرت لي الجانب العملي الذي لم أجده في أي مكان آخر، شكراً لكم.",
        videoUrl: "#"
    },
    {
        id: 3,
        name: "إبراهيم خالد",
        specialty: "فني طوارئ",
        year: "دفعة 2023",
        image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
        quote: "الدراسة كانت تحدياً رائعاً، والآن أمتلك كافة المهارات اللازمة لإنقاذ الأرواح.",
        videoUrl: "#"
    }
];

export default function GraduatesSection() {
    return (
        <section className="py-24 bg-zinc-50 overflow-hidden" id="graduates">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-black mb-6 italic"
                    >
                        <Award size={18} />
                        قصص نجاح أبطالنا
                    </motion.div>
                    <h2 className="text-5xl font-black text-zinc-900 mb-6 italic">خريجو أكاديمية بدر 🎓</h2>
                    <p className="text-zinc-500 text-lg font-bold max-w-2xl mx-auto">
                        نفخر بكل طالب وطالبة أكملوا رحلتهم التعليمية معنا وانطلقوا لسوق العمل بكل كفاءة واقتدار.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {graduates.map((grad, i) => (
                        <motion.div
                            key={grad.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative bg-white rounded-[3rem] p-8 shadow-2xl shadow-zinc-200 border border-zinc-100 hover:-translate-y-4 transition-all duration-500"
                        >
                            <div className="relative mb-8 rounded-[2rem] overflow-hidden aspect-[4/5] shadow-xl">
                                <img
                                    src={grad.image}
                                    alt={grad.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                                    <div className="text-white">
                                        <div className="flex items-center gap-1 text-amber-500 mb-2">
                                            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                                        </div>
                                        <h4 className="text-2xl font-black italic">{grad.name}</h4>
                                        <p className="text-sm font-bold opacity-80">{grad.specialty} • {grad.year}</p>
                                    </div>
                                </div>

                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm">
                                    <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary shadow-2xl hover:scale-110 active:scale-95 transition-all">
                                        <Play size={32} fill="currentColor" />
                                    </button>
                                </div>
                            </div>

                            <div className="relative">
                                <Quote className="absolute -top-4 -right-2 text-primary/10 w-16 h-16" />
                                <p className="text-zinc-600 font-bold italic leading-relaxed mb-8 relative z-10 pr-4">
                                    "{grad.quote}"
                                </p>
                                <div className="flex items-center justify-between border-t border-zinc-50 pt-6">
                                    <span className="text-xs font-black text-zinc-400 uppercase tracking-widest">قصة نجاح حقيقية</span>
                                    <button className="text-primary font-black flex items-center gap-1 hover:underline text-sm transition-all">
                                        مشاهدة الفيديو
                                        <ExternalLink size={16} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Stats / Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="mt-20 bg-zinc-900 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-primary/20 relative overflow-hidden"
                >
                    <div className="relative z-10 max-w-xl text-right" dir="rtl">
                        <h3 className="text-3xl font-black mb-4 italic">أكثر من 5000 خريج في سوق العمل! 🚀</h3>
                        <p className="text-zinc-400 font-bold leading-relaxed">
                            انضم لشبكة خريجينا واستفد من خدمات التوظيف المخصصة لطلاب الأكاديمية فقط. رحلة نجاحك تبدأ من هنا.
                        </p>
                    </div>
                    <button className="relative z-10 px-10 py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all">
                        سجل الآن وكن أحدهم
                    </button>
                    {/* Decorative element */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                </motion.div>
            </div>
        </section>
    );
}
