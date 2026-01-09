"use client";

import { motion } from "framer-motion";
import { HeartPulse, Stethoscope, BriefcaseMedical, Award } from "lucide-react";

const specs = [
    {
        title: "مساعد خدمات صحية",
        desc: "برنامج تدريبي مكثف على رعاية المرضى والتعامل مع الأجهزة الطبية.",
        icon: <HeartPulse className="w-8 h-8" />,
        color: "bg-blue-500",
    },
    {
        title: "معاون صحي",
        desc: "تأهيل للعمل في الوحدات الصحية والمراكز الطبية التخصصية.",
        icon: <Stethoscope className="w-8 h-8" />,
        color: "bg-purple-500",
    },
    {
        title: "رعاية مسنين",
        desc: "تدريب متخصص على التعامل مع كبار السن وتقديم الدعم الصحي والنفسي.",
        icon: <BriefcaseMedical className="w-8 h-8" />,
        color: "bg-rose-500",
    },
    {
        title: "شهادة معتمدة",
        desc: "الحصول على شهادة تمكنك من تغيير المسمى في البطاقة الشخصية.",
        icon: <Award className="w-8 h-8" />,
        color: "bg-amber-500",
    },
];

export default function Specialties() {
    return (
        <section id="specialties" className="py-24 bg-zinc-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-zinc-900 mb-4">تخصصات الأكاديمية</h2>
                    <p className="text-zinc-600 text-lg">
                        نقدم برامج تدريبية متكاملة مصممة خصيصاً لتلبية احتياجات سوق العمل الطبي في مصر.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {specs.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 hover:shadow-xl hover:shadow-primary/5 transition-all group"
                        >
                            <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-zinc-900 mb-3">{item.title}</h3>
                            <p className="text-zinc-500 leading-relaxed text-sm">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
