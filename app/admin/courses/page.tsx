"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    BookOpen,
    Plus,
    PlayCircle,
    Users,
    Clock,
    MoreHorizontal,
    Layout,
    Layers,
    FileVideo,
    CheckCircle2,
    Trash2
} from "lucide-react";
import { useState } from "react";
import AddCourseModal from "@/components/admin/AddCourseModal";

export default function CoursesManagement() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [showSuccessToast, setShowSuccessToast] = useState(false);
    const [courses, setCourses] = useState([
        {
            id: 1,
            title: "أساسيات التمريض العام",
            students: 450,
            lessons: 24,
            duration: "45 ساعة",
            status: "نشط",
            image: "https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=400"
        },
        {
            id: 2,
            title: "دورة رعاية المسنين المتكاملة",
            students: 120,
            lessons: 18,
            duration: "30 ساعة",
            status: "نشط",
            image: "https://images.unsplash.com/photo-1581578769538-da13f990a469?auto=format&fit=crop&q=80&w=400"
        },
        {
            id: 3,
            title: "الإسعافات الأولية للطوارئ",
            students: 85,
            lessons: 12,
            duration: "15 ساعة",
            status: "قيد المراجعة",
            image: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&q=80&w=400"
        },
    ]);

    const handleAddCourse = (newCourse: any) => {
        setCourses([newCourse, ...courses]);
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 3000);
    };

    const removeCourse = (id: number) => {
        setCourses(courses.filter(c => c.id !== id));
    };

    return (
        <div className="space-y-12">
            {/* Toast Notification */}
            <AnimatePresence>
                {showSuccessToast && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed top-24 left-1/2 -translate-x-1/2 z-[110] bg-zinc-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-black italic border border-white/10"
                    >
                        <CheckCircle2 size={24} className="text-primary" />
                        تم إضافة التخصص الجديد بنجاح!
                    </motion.div>
                )}
            </AnimatePresence>

            <AddCourseModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddCourse}
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-right" dir="rtl">
                <div>
                    <h1 className="text-4xl font-black text-zinc-900 mb-2 italic">إدارة الدورات 📚</h1>
                    <p className="text-zinc-500 font-medium italic text-lg">إضافة محاضرات جديدة، تعديل المحتوى، ومتابعة التفاعل.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="h-16 px-10 rounded-2xl bg-primary text-white font-black shadow-2xl shadow-primary/30 hover:bg-primary-hover hover:scale-105 transition-all flex items-center gap-2 active:scale-95"
                >
                    <Plus size={24} />
                    إنشاء دورة تدريبية
                </button>
            </div>

            {/* Course Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <CourseSummaryCard icon={<Layout className="text-blue-500" />} label="إجمالي الدورات" value={courses.length.toString()} />
                <CourseSummaryCard icon={<FileVideo className="text-purple-500" />} label="إجمالي المحاضرات" value="184" />
                <CourseSummaryCard icon={<Layers className="text-emerald-500" />} label="الأقسام" value="4" />
            </div>

            {/* Course Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {courses.map((course, i) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9, rotate: -2 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-sm overflow-hidden group hover:shadow-2xl hover:shadow-primary/5 transition-all relative"
                        >
                            <div className="h-56 relative overflow-hidden">
                                <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute top-4 left-4">
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${course.status === 'نشط' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'}`}>
                                        {course.status}
                                    </span>
                                </div>

                                {/* Delete Action Overlay */}
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeCourse(course.id); }}
                                    className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white opacity-0 group-hover:opacity-100 hover:bg-rose-500 transition-all z-20"
                                >
                                    <Trash2 size={18} />
                                </button>

                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <button className="w-full py-3 bg-white text-zinc-900 font-black rounded-xl flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-all">
                                        <PlayCircle size={20} />
                                        معاينة المحتوى
                                    </button>
                                </div>
                            </div>

                            <div className="p-8 text-right" dir="rtl">
                                <h3 className="text-xl font-black text-zinc-900 mb-6 group-hover:text-primary transition-colors min-h-[3rem]">{course.title}</h3>

                                <div className="grid grid-cols-3 gap-4 border-t border-zinc-50 pt-6">
                                    <div className="text-center">
                                        <Users size={18} className="mx-auto text-zinc-400 mb-2" />
                                        <div className="text-sm font-black text-zinc-900">{course.students}</div>
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase">طالب</div>
                                    </div>
                                    <div className="text-center border-x border-zinc-50">
                                        <BookOpen size={18} className="mx-auto text-zinc-400 mb-2" />
                                        <div className="text-sm font-black text-zinc-900">{course.lessons}</div>
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase">درس</div>
                                    </div>
                                    <div className="text-center">
                                        <Clock size={18} className="mx-auto text-zinc-400 mb-2" />
                                        <div className="text-sm font-black text-zinc-900">{course.duration}</div>
                                        <div className="text-[10px] font-bold text-zinc-400 uppercase">مدة</div>
                                    </div>
                                </div>

                                <div className="mt-8 flex justify-between items-center bg-zinc-50 p-4 rounded-2xl">
                                    <div className="flex -space-x-3 space-x-reverse items-center">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-zinc-200" />
                                        ))}
                                        <span className="text-[10px] font-bold text-zinc-400 mr-2">مسجلين الآن</span>
                                    </div>
                                    <button className="p-2 bg-white rounded-lg text-zinc-400 hover:text-zinc-900 transition-colors">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Add New Project Card Placeholder */}
                <div
                    onClick={() => setIsModalOpen(true)}
                    className="border-4 border-dashed border-zinc-200 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-zinc-400 hover:border-primary/40 hover:text-primary/40 transition-all cursor-pointer group"
                >
                    <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/5 transition-all">
                        <Plus size={32} />
                    </div>
                    <span className="font-black italic">إضافة تخصص جديد</span>
                </div>
            </div>
        </div>
    );
}

function CourseSummaryCard({ icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <div className="bg-white p-6 rounded-[2rem] border border-zinc-100 shadow-sm flex items-center gap-6 text-right" dir="rtl">
            <div className="w-14 h-14 rounded-2xl bg-zinc-50 flex items-center justify-center">
                {icon}
            </div>
            <div>
                <div className="text-2xl font-black text-zinc-900">{value}</div>
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-wide">{label}</p>
            </div>
        </div>
    );
}
