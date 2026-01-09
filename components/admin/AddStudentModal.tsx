"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    User,
    Mail,
    Phone,
    BookOpen,
    Check,
    Shield,
    AlertCircle,
    Save,
    Loader2
} from "lucide-react";

interface AddStudentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (student: any) => void;
}

export default function AddStudentModal({ isOpen, onClose, onAdd }: AddStudentModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        course: "مساعد تمريض",
        status: "نشط"
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [step, setStep] = useState(1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            onAdd({ ...formData, id: Math.random().toString(), date: new Date().toISOString().split('T')[0] });
            setIsSubmitting(false);
            setFormData({ name: "", email: "", phone: "", course: "مساعد تمريض", status: "نشط" });
            setStep(1);
            onClose();
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-zinc-900 p-8 text-white flex justify-between items-center text-right" dir="rtl">
                            <div>
                                <h3 className="text-2xl font-black italic">إضافة طالب جديد 🎓</h3>
                                <p className="text-zinc-400 text-sm font-medium mt-1">أدخل بيانات الطالب للالتحاق بالأكاديمية</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                                <X />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-8 space-y-8 text-right" dir="rtl">
                            {/* Progress Bar */}
                            <div className="flex gap-2">
                                <div className={`h-1.5 flex-grow rounded-full transition-all duration-500 ${step >= 1 ? 'bg-primary' : 'bg-zinc-100'}`} />
                                <div className={`h-1.5 flex-grow rounded-full transition-all duration-500 ${step >= 2 ? 'bg-primary' : 'bg-zinc-100'}`} />
                            </div>

                            {step === 1 ? (
                                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-zinc-500 mr-1 italic">الاسم بالكامل</label>
                                        <div className="relative">
                                            <User className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                            <input
                                                required
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="مثال: أحمد محمد علي"
                                                className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 pl-4 outline-none focus:border-primary transition-all font-bold"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-zinc-500 mr-1 italic">البريد الإلكتروني</label>
                                        <div className="relative">
                                            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                            <input
                                                required
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="example@badr.com"
                                                className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 pl-4 outline-none focus:border-primary transition-all font-bold text-right"
                                                dir="ltr"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-zinc-500 mr-1 italic">رقم الهاتف</label>
                                        <div className="relative">
                                            <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                            <input
                                                required
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                placeholder="01xxxxxxxxx"
                                                className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 pl-4 outline-none focus:border-primary transition-all font-bold"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-black text-zinc-500 mr-1 italic">اختيار التخصص</label>
                                        <div className="relative">
                                            <BookOpen className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                            <select
                                                value={formData.course}
                                                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                                                className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 pl-4 outline-none focus:border-primary transition-all font-bold appearance-none cursor-pointer"
                                            >
                                                <option>مساعد تمريض</option>
                                                <option>رعاية مسنين</option>
                                                <option>معاون صحي</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-blue-50 border border-blue-100 rounded-3xl">
                                        <div className="flex gap-4">
                                            <Shield className="text-blue-500 shrink-0" />
                                            <div>
                                                <h4 className="font-bold text-blue-900 text-sm mb-1">التحقق من البيانات</h4>
                                                <p className="text-xs text-blue-700 font-medium leading-relaxed">سيتم إرسال بريد إلكتروني تلقائي للطالب يحتوي على بيانات الدخول الخاصة به.</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <div className="flex gap-4 pt-4">
                                {step === 1 ? (
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="flex-grow h-14 bg-zinc-900 text-white font-black rounded-2xl shadow-xl shadow-zinc-200 hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
                                    >
                                        التالي
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="px-8 h-14 bg-zinc-100 text-zinc-600 font-black rounded-2xl hover:bg-zinc-200 transition-all"
                                        >
                                            رجوع
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="flex-grow h-14 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-hover transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                                        >
                                            {isSubmitting ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                                            إتمام الإضافة
                                        </button>
                                    </>
                                )}
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
