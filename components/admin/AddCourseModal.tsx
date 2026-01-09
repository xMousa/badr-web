"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    BookOpen,
    Image as ImageIcon,
    Clock,
    Layers,
    Save,
    Loader2,
    FileText,
    Video
} from "lucide-react";

interface AddCourseModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (course: any) => void;
}

export default function AddCourseModal({ isOpen, onClose, onAdd }: AddCourseModalProps) {
    const [formData, setFormData] = useState({
        title: "",
        duration: "",
        lessons: "",
        description: "",
        image: "https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=400",
        status: "نشط"
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            onAdd({
                ...formData,
                id: Math.random(),
                students: 0,
                lessons: parseInt(formData.lessons) || 0
            });
            setIsSubmitting(false);
            setFormData({ title: "", duration: "", lessons: "", description: "", image: "", status: "نشط" });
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
                        className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-primary p-8 text-white flex justify-between items-center text-right" dir="rtl">
                            <div>
                                <h3 className="text-2xl font-black italic">إضافة تخصص جديد 📚</h3>
                                <p className="text-white/70 text-sm font-medium mt-1">قم بتعريف دورة تدريبية جديدة في المنصة</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                                <X />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-10 space-y-6 text-right" dir="rtl">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-500 mr-1 italic">عنوان الدورة</label>
                                    <div className="relative">
                                        <BookOpen className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                        <input
                                            required
                                            type="text"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            placeholder="مثال: أساسيات التمريض العام"
                                            className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary transition-all font-bold"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-500 mr-1 italic">رابط صورة الغلاف</label>
                                    <div className="relative">
                                        <ImageIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                        <input
                                            required
                                            type="text"
                                            value={formData.image}
                                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                            placeholder="https://..."
                                            className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary transition-all font-bold dir-ltr text-left"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-500 mr-1 italic">المدة الزمنية (مثلاً: 40 ساعة)</label>
                                    <div className="relative">
                                        <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                        <input
                                            required
                                            type="text"
                                            value={formData.duration}
                                            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                            placeholder="40 ساعة"
                                            className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary transition-all font-bold"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-black text-zinc-500 mr-1 italic">عدد المحاضرات</label>
                                    <div className="relative">
                                        <Video className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                        <input
                                            required
                                            type="number"
                                            value={formData.lessons}
                                            onChange={(e) => setFormData({ ...formData, lessons: e.target.value })}
                                            placeholder="20"
                                            className="w-full h-14 bg-zinc-50 border border-zinc-100 rounded-2xl pr-12 outline-none focus:border-primary transition-all font-bold"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-black text-zinc-500 mr-1 italic">وصف مختصر</label>
                                <textarea
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="اكتب نبذة عن المحتوى التعليمي..."
                                    className="w-full bg-zinc-50 border border-zinc-100 rounded-3xl p-6 outline-none focus:border-primary transition-all font-medium"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full h-16 bg-zinc-900 text-white font-black rounded-2xl shadow-xl shadow-zinc-200 hover:bg-zinc-800 transition-all flex items-center justify-center gap-3 disabled:opacity-70 active:scale-95"
                            >
                                {isSubmitting ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                                نشر الدورة الآن
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
