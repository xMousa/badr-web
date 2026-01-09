"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    Users,
    Search,
    Filter,
    Plus,
    MoreVertical,
    Mail,
    Phone,
    Calendar,
    Download,
    Trash2,
    Edit2,
    ExternalLink,
    CheckCircle2
} from "lucide-react";
import { useState } from "react";
import AddStudentModal from "@/components/admin/AddStudentModal";

export default function StudentsManagement() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [students, setStudents] = useState([
        { id: "101", name: "محمود حسن علي", email: "m.hassan@email.com", phone: "01023456789", course: "مساعد تمريض", date: "2024-01-10", status: "نشط" },
        { id: "102", name: "أحمد سيد محمد", email: "a.sayed@email.com", phone: "01123456789", course: "رعاية مسنين", date: "2024-01-08", status: "خريج" },
        { id: "103", name: "سارة خالد إبراهيم", email: "s.khaled@email.com", phone: "01223456789", course: "مساعد تمريض", date: "2024-01-05", status: "نشط" },
        { id: "104", name: "هبة الله مجدي", email: "h.magdy@email.com", phone: "01523456789", course: "معاون صحي", date: "2024-01-01", status: "موقوف" },
    ]);

    const [showSuccessToast, setShowSuccessToast] = useState(false);

    const handleAddStudent = (newStudent: any) => {
        setStudents([newStudent, ...students]);
        setShowSuccessToast(true);
        setTimeout(() => setShowSuccessToast(false), 3000);
    };

    const removeStudent = (id: string) => {
        setStudents(students.filter(s => s.id !== id));
    };

    return (
        <div className="space-y-8">
            {/* Success Toast */}
            <AnimatePresence>
                {showSuccessToast && (
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed top-24 left-1/2 -translate-x-1/2 z-[110] bg-emerald-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-black italic"
                    >
                        <CheckCircle2 size={24} />
                        تم إضافة الطالب بنجاح!
                    </motion.div>
                )}
            </AnimatePresence>

            <AddStudentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddStudent}
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h1 className="text-4xl font-black text-zinc-900 mb-2 italic">إدارة الطلاب 👥</h1>
                    <p className="text-zinc-500 font-medium italic text-lg">إدارة البيانات، المتابعة، والتحكم في حسابات الطلاب.</p>
                </div>
                <div className="flex gap-3">
                    <button className="h-14 px-6 rounded-2xl border border-zinc-200 bg-white font-bold text-zinc-600 hover:bg-zinc-50 transition-all flex items-center gap-2">
                        <Download size={20} />
                        تصدير البيانات
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="h-14 px-8 rounded-2xl bg-primary text-white font-black shadow-xl shadow-primary/20 hover:bg-primary-hover transition-all flex items-center gap-2 active:scale-95"
                    >
                        <Plus size={20} />
                        إضافة طالب جديد
                    </button>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-[2rem] border border-zinc-100 shadow-sm flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="البحث بالاسم، البريد، أو رقم الهاتف..."
                        className="w-full h-14 bg-zinc-50 border-none rounded-2xl pr-12 pl-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all font-medium"
                    />
                </div>
                <button className="h-14 px-6 border border-zinc-100 rounded-2xl bg-zinc-50 text-zinc-500 hover:bg-zinc-100 transition-all flex items-center justify-center gap-2">
                    <Filter size={20} />
                    <span className="font-bold">تصفية</span>
                </button>
            </div>

            {/* Students List */}
            <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-right border-collapse">
                        <thead>
                            <tr className="bg-zinc-50/50 border-b border-zinc-100">
                                <th className="px-8 py-5 text-sm font-black text-zinc-400 uppercase tracking-widest">الطالب</th>
                                <th className="px-8 py-5 text-sm font-black text-zinc-400 uppercase tracking-widest">التخصص</th>
                                <th className="px-8 py-5 text-sm font-black text-zinc-400 uppercase tracking-widest text-center">تاريخ التسجيل</th>
                                <th className="px-8 py-5 text-sm font-black text-zinc-400 uppercase tracking-widest text-center">الحالة</th>
                                <th className="px-8 py-5 text-sm font-black text-zinc-400 uppercase tracking-widest text-left">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-50">
                            <AnimatePresence mode="popLayout">
                                {students.map((student, i) => (
                                    <motion.tr
                                        key={student.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="group hover:bg-zinc-50/80 transition-all cursor-pointer"
                                    >
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black uppercase">
                                                    {student.name.split(' ')[0][0]}{student.name.split(' ')[1]?.[0] || ''}
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-zinc-900 leading-none mb-1.5">{student.name}</h4>
                                                    <div className="flex gap-3 text-xs text-zinc-400">
                                                        <span className="flex items-center gap-1 italic"><Mail size={12} /> {student.email}</span>
                                                        <span className="flex items-center gap-1 italic"><Phone size={12} /> {student.phone}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-sm font-black text-zinc-600">{student.course}</span>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <div className="flex items-center justify-center gap-2 text-zinc-500 text-sm font-bold italic">
                                                <Calendar size={14} />
                                                {student.date}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black ${student.status === 'نشط' ? 'bg-emerald-100 text-emerald-600' :
                                                    student.status === 'خريج' ? 'bg-blue-100 text-blue-600' : 'bg-rose-100 text-rose-600'
                                                }`}>
                                                {student.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-left">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2.5 rounded-xl bg-white border border-zinc-200 text-zinc-400 hover:text-primary hover:border-primary transition-all">
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); removeStudent(student.id); }}
                                                    className="p-2.5 rounded-xl bg-white border border-zinc-200 text-zinc-400 hover:text-rose-500 hover:border-rose-500 transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                                <button className="p-2.5 rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:scale-110 transition-all">
                                                    <ExternalLink size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
