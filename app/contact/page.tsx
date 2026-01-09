"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
            setTimeout(() => setIsSuccess(false), 5000);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-zinc-50" dir="rtl">
            <Navbar />

            <main className="pt-32 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    {/* Page Header */}
                    <div className="text-center mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 text-primary font-black italic mb-6"
                        >
                            <MessageSquare size={20} />
                            نحن هنا لمساعدتك
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-black text-zinc-900 mb-8 italic"
                        >
                            تواصل <span className="text-primary">معنا</span> 📞
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-zinc-500 font-bold max-w-3xl mx-auto leading-relaxed"
                        >
                            لديك استفسار؟ نحن متواجدون دائماً للإجابة على أسئلتك ومساعدتك في اختيار المسار التعليمي المناسب.
                        </motion.p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-10 mb-20">
                        {/* Contact Info Cards */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-white rounded-[3rem] p-10 shadow-xl shadow-zinc-200 border border-zinc-100 text-right hover:-translate-y-2 transition-all"
                        >
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                                <MapPin size={32} />
                            </div>
                            <h3 className="text-2xl font-black text-zinc-900 mb-4">العنوان</h3>
                            <p className="text-zinc-600 font-bold leading-relaxed">
                                محافظة البحيرة، مركز بدر<br />
                                عند معمل فتح الله<br />
                                الدور الثاني
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white rounded-[3rem] p-10 shadow-xl shadow-zinc-200 border border-zinc-100 text-right hover:-translate-y-2 transition-all"
                        >
                            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 mb-6">
                                <Phone size={32} />
                            </div>
                            <h3 className="text-2xl font-black text-zinc-900 mb-4">الهاتف</h3>
                            <a href="tel:01097266505" className="text-zinc-600 font-black text-xl hover:text-primary transition-colors block" dir="ltr">
                                01097266505
                            </a>
                            <p className="text-zinc-400 text-sm font-bold mt-2">متاح من السبت للخميس</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white rounded-[3rem] p-10 shadow-xl shadow-zinc-200 border border-zinc-100 text-right hover:-translate-y-2 transition-all"
                        >
                            <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-6">
                                <Clock size={32} />
                            </div>
                            <h3 className="text-2xl font-black text-zinc-900 mb-4">ساعات العمل</h3>
                            <p className="text-zinc-600 font-bold leading-relaxed">
                                السبت - الخميس<br />
                                9:00 ص - 5:00 م<br />
                                <span className="text-rose-500">الجمعة: مغلق</span>
                            </p>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-zinc-200 border border-zinc-100"
                        >
                            <h2 className="text-3xl font-black text-zinc-900 mb-8 italic text-right">أرسل لنا رسالة 💬</h2>

                            {isSuccess && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mb-8 p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-700 font-bold text-right"
                                >
                                    ✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-zinc-700 mr-1">الاسم الكامل *</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl px-4 outline-none focus:border-primary focus:bg-white transition-all font-bold text-right"
                                            placeholder="أدخل اسمك"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-zinc-700 mr-1">رقم الهاتف *</label>
                                        <input
                                            required
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl px-4 outline-none focus:border-primary focus:bg-white transition-all font-bold"
                                            placeholder="01xxxxxxxxx"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-700 mr-1">البريد الإلكتروني</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl px-4 outline-none focus:border-primary focus:bg-white transition-all font-bold text-right"
                                        placeholder="example@email.com"
                                        dir="ltr"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-700 mr-1">الموضوع *</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full h-14 bg-zinc-50 border-2 border-zinc-100 rounded-2xl px-4 outline-none focus:border-primary focus:bg-white transition-all font-bold text-right"
                                        placeholder="استفسار عن التسجيل"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-700 mr-1">الرسالة *</label>
                                    <textarea
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={6}
                                        className="w-full bg-zinc-50 border-2 border-zinc-100 rounded-2xl p-4 outline-none focus:border-primary focus:bg-white transition-all font-bold resize-none text-right"
                                        placeholder="اكتب رسالتك هنا..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full h-16 bg-primary text-white font-black text-xl rounded-2xl shadow-xl shadow-primary/30 hover:bg-primary-hover active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                                >
                                    {isSubmitting ? (
                                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            إرسال الرسالة
                                            <Send size={20} />
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>

                        {/* Map & Social */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 }}
                            className="space-y-8"
                        >
                            {/* Map Placeholder */}
                            <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-zinc-200 border border-zinc-100 h-96">
                                <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400 font-bold">
                                    <div className="text-center">
                                        <MapPin size={48} className="mx-auto mb-4 text-primary" />
                                        <p className="text-lg">خريطة الموقع</p>
                                        <p className="text-sm">محافظة البحيرة - مركز بدر</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="bg-zinc-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-black mb-6 italic text-right">تابعنا على السوشيال ميديا 📱</h3>
                                    <p className="text-zinc-400 font-bold mb-8 text-right">ابقَ على اطلاع بآخر الأخبار والدورات الجديدة</p>
                                    <div className="flex gap-4">
                                        <a href="#" className="w-14 h-14 bg-white/10 hover:bg-primary rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                                            <Facebook size={24} />
                                        </a>
                                        <a href="#" className="w-14 h-14 bg-white/10 hover:bg-primary rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                                            <Instagram size={24} />
                                        </a>
                                        <a href="#" className="w-14 h-14 bg-white/10 hover:bg-primary rounded-2xl flex items-center justify-center transition-all hover:scale-110">
                                            <Twitter size={24} />
                                        </a>
                                    </div>
                                </div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
