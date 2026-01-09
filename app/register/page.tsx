"use client";

import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, ArrowRight, Home, CheckCircle2, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        fullName: "",
        country: "مصر",
        email: "",
        phone: "",
        whatsapp: "",
        alternativePhone: ""
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API registration
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
        }, 2000);
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 text-right" dir="rtl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-white rounded-[3rem] p-12 shadow-2xl text-center"
                >
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle2 size={40} />
                    </div>
                    <h1 className="text-3xl font-black text-zinc-900 mb-4">تم تسجيل طلبك بنجاح!</h1>
                    <p className="text-zinc-500 font-bold mb-10 leading-relaxed italic">
                        شكرًا لاهتمامك بالانضمام لأكاديمية بدر. سيقوم قسم القبول والتسجيل بالتواصل معك عبر الهاتف أو الواتساب خلال 24 ساعة.
                    </p>
                    <Link href="/" className="inline-flex items-center gap-2 text-primary font-black hover:underline">
                        العودة للرئيسية
                        <ArrowRight size={20} className="rotate-180" />
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 relative overflow-hidden text-right" dir="rtl">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-full h-[500px] bg-primary/5 -z-10" />

            <Link
                href="/"
                className="absolute top-10 right-10 flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors font-bold"
            >
                <Home className="w-5 h-5" />
                العودة للرئيسية
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl p-10 border border-zinc-100 my-20"
            >
                <div className="text-center mb-12">
                    <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto mb-6">
                        <User className="w-10 h-10" />
                    </div>
                    <h1 className="text-3xl font-black text-zinc-900 mb-2 italic">سجل بياناتك الآن</h1>
                    <p className="text-zinc-500 font-bold italic">كن جزءاً من الدفعة القادمة في أكاديمية بدر</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Full Name */}
                        <div className="space-y-2">
                            <label className="text-sm font-black text-zinc-700 mr-1 italic">الاسم ثلاثي أو رباعي *</label>
                            <div className="relative">
                                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                                <input
                                    required
                                    type="text"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                    placeholder="الاسم كما هو في البطاقة"
                                    className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary focus:bg-white transition-all font-bold"
                                />
                            </div>
                        </div>

                        {/* Country */}
                        <div className="space-y-2">
                            <label className="text-sm font-black text-zinc-700 mr-1 italic">البلد / المحافظة *</label>
                            <div className="relative">
                                <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                                <input
                                    required
                                    type="text"
                                    value={formData.country}
                                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                    placeholder="مثال: القاهرة"
                                    className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary focus:bg-white transition-all font-bold"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-sm font-black text-zinc-700 mr-1 italic">البريد الإلكتروني (إن وجد)</label>
                        <div className="relative">
                            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="example@email.com"
                                className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary focus:bg-white transition-all font-bold text-right"
                                dir="ltr"
                            />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Phone */}
                        <div className="space-y-2">
                            <label className="text-sm font-black text-zinc-700 mr-1 italic">رقم الهاتف الأساسي *</label>
                            <div className="relative">
                                <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                                <input
                                    required
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="01xxxxxxxxx"
                                    className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary focus:bg-white transition-all font-bold"
                                />
                            </div>
                        </div>

                        {/* Whatsapp */}
                        <div className="space-y-2">
                            <label className="text-sm font-black text-zinc-700 mr-1 italic">رقم الواتساب *</label>
                            <div className="relative">
                                <MessageSquare className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                                <input
                                    required
                                    type="tel"
                                    value={formData.whatsapp}
                                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                    placeholder="01xxxxxxxxx"
                                    className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary focus:bg-white transition-all font-bold"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Alternative Phone */}
                    <div className="space-y-2">
                        <label className="text-sm font-black text-zinc-700 mr-1 italic">رقم أخر (اختياري)</label>
                        <div className="relative">
                            <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
                            <input
                                type="tel"
                                value={formData.alternativePhone}
                                onChange={(e) => setFormData({ ...formData, alternativePhone: e.target.value })}
                                placeholder="رقم طوارئ أو رقم بديل"
                                className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary focus:bg-white transition-all font-bold"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-16 bg-primary text-white font-black text-xl rounded-2xl shadow-xl shadow-primary/30 hover:bg-primary-hover active:scale-95 transition-all flex items-center justify-center gap-2 mt-10 disabled:opacity-70"
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                إرسال طلب الانضمام
                                <ArrowRight className="w-5 h-5 mr-1" />
                            </>
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
