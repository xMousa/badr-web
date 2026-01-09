"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function DirectorSection() {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-20 relative text-white">
                    <div className="absolute top-0 left-0 p-10 opacity-10">
                        <Quote className="w-40 h-40" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
                        <div className="order-2 md:order-1">
                            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">
                                كلمة إدارة الأكاديمية
                            </span>
                            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                                د. محمود صبحي <br />
                                <span className="text-zinc-400 text-2xl">مدير الأكاديمية</span>
                            </h2>
                            <p className="text-zinc-400 text-xl leading-relaxed mb-8 italic">
                                "هدفنا ليس فقط التدريب، بل بناء كوادر صحية مؤهلة قادرة على تقديم أفضل خدمة طبية للمجتمع المصري. نحن نؤمن بأن كل طالب هو استثمار في مستقبل الصحة في مصر."
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-1 bg-primary rounded-full" />
                                <span className="text-zinc-300 font-medium">رؤيتنا 2030 لتطوير المساعدات الصحية</span>
                            </div>
                        </div>

                        <div className="order-1 md:order-2">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="aspect-square bg-zinc-800 rounded-full overflow-hidden border-8 border-zinc-800 shadow-2xl relative"
                            >
                                {/* Director image placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center text-zinc-600 font-bold text-lg">
                                    صورة د. محمود صبحي
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
