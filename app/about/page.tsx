"use client";

import { motion } from "framer-motion";
import {
    History,
    Target,
    Users,
    Building2,
    Medal,
    Briefcase,
    Users2,
    Stethoscope
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const milestones = [
    {
        year: "2020",
        title: "تأسيس الأكاديمية",
        desc: "بدأت الرحلة بفرع واحد ورؤية لتطوير الكوادر الصحية في مصر."
    },
    {
        year: "2022",
        title: "اعتمادات دولية",
        desc: "الحصول على أول اعتماد رسمي لبرامج التدريب المهني في التمريض."
    },
    {
        year: "2024",
        title: "تخريج 500+ طالب",
        desc: "الاحتفال بنجاح الدفعة الأكبر والتحاقهم بسوق العمل الطبي."
    },
    {
        year: "2026",
        title: "التوسع الرقمي",
        desc: "إطلاق المنصة التعليمية الأحدث لتعليم التمريض أونلاين."
    }
];

const features = [
    {
        icon: <Users className="w-8 h-8 text-primary" />,
        title: "نخبة من الأطباء",
        desc: "برامجنا تحت إشراف مباشر من أطباء متخصصين لضمان جودة المعلومة."
    },
    {
        icon: <Building2 className="w-8 h-8 text-indigo-500" />,
        title: "تدريب عملي",
        desc: "شراكات مع أكبر المستشفيات في مصر لتطبيق ما يتم دراسته نظرياً."
    },
    {
        icon: <Medal className="w-8 h-8 text-amber-500" />,
        title: "شهادات معتمدة",
        desc: "شهادات تمكنك من تغيير المسمى الوظيفي في بطاقتك الشخصية رسمياً."
    }
];

export default function AboutPage() {
    return (
        <main className="min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-40 pb-20 bg-zinc-900 text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-primary/10 -z-0" />
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-black mb-8 leading-tight"
                    >
                        عن أكاديمية بدر التخصصي
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed"
                    >
                        نحن مؤسسة رائدة في مجال التدريب والتأهيل المهني الصحي بجمهورية مصر العربية،
                        نسعى لتمكين الشباب من خلال برامج تعليمية تجمع بين العلم والخبرة العملية.
                    </motion.p>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-12">
                        {features.map((f, i) => (
                            <div key={i} className="p-10 rounded-[2.5rem] bg-zinc-50 border border-zinc-100 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    {f.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-zinc-900 mb-4">{f.title}</h3>
                                <p className="text-zinc-500 leading-relaxed font-medium">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Narrative Section */}
            <section className="py-24 bg-zinc-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-20 items-center">
                        <div className="relative">
                            <div className="aspect-square bg-white rounded-[3rem] p-4 shadow-2xl relative z-10 overflow-hidden">
                                {/* Image Placeholder */}
                                <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400 font-bold italic">
                                    صورة تدريب عملي للأكاديمية
                                </div>
                            </div>
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-0" />
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-0" />
                        </div>

                        <div>
                            <div className="flex items-center gap-3 text-primary font-black mb-6">
                                <Target />
                                <span>رسالتنا وأهدافنا</span>
                            </div>
                            <h2 className="text-4xl font-black text-zinc-900 mb-8 leading-tight">
                                نسعى لتغيير مفهوم التمريض الخاص في مصر
                            </h2>
                            <div className="space-y-6">
                                <p className="text-zinc-600 text-lg leading-relaxed">
                                    في أكاديمية بدر، لا نكتفي بإعطاء المعلومات، بل نصنع مهنيين. نحن نتفهم احتياجات سوق العمل الطبي المصري، ولذلك نركز على لقب "مساعد خدمات صحية" ليكون لقباً يفتخر به حامله.
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="bg-white p-6 rounded-2xl border border-zinc-200">
                                        <div className="text-primary font-bold text-3xl mb-1">98%</div>
                                        <div className="text-sm text-zinc-500">نسبة رضا الطلاب</div>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl border border-zinc-200">
                                        <div className="text-primary font-bold text-3xl mb-1">+400</div>
                                        <div className="text-sm text-zinc-500">فرصة عمل موفرة</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-4xl font-black text-zinc-900 mb-4">رحلتنا في نقاط</h2>
                    <p className="text-zinc-500">من مجرد فكرة إلى صرح تعليمي رائد</p>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative">
                    <div className="absolute top-0 bottom-0 right-1/2 w-1 bg-zinc-100 hidden md:block" />

                    <div className="space-y-16 relative">
                        {milestones.map((m, i) => (
                            <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="flex-1 text-center md:text-right">
                                    {i % 2 === 0 ? (
                                        <div className="md:pr-12 text-center md:text-left">
                                            <span className="text-primary font-black text-2xl mb-2 block">{m.year}</span>
                                            <h4 className="text-2xl font-bold text-zinc-900 mb-3">{m.title}</h4>
                                            <p className="text-zinc-500 leading-relaxed">{m.desc}</p>
                                        </div>
                                    ) : (
                                        <div className="md:pl-12">
                                            <span className="text-primary font-black text-2xl mb-2 block">{m.year}</span>
                                            <h4 className="text-2xl font-bold text-zinc-900 mb-3">{m.title}</h4>
                                            <p className="text-zinc-500 leading-relaxed">{m.desc}</p>
                                        </div>
                                    )}
                                </div>
                                <div className="w-12 h-12 bg-white border-4 border-primary rounded-full relative z-10 hidden md:flex items-center justify-center shadow-lg">
                                    <div className="w-3 h-3 bg-primary rounded-full" />
                                </div>
                                <div className="flex-1" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
