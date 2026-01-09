"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    Trash2,
    CheckCircle2,
    HelpCircle,
    Clock,
    Save,
    X,
    FileText,
    Check,
    ChevronLeft,
    Settings2
} from "lucide-react";

interface Question {
    id: string;
    text: string;
    options: string[];
    correctAnswer: number;
}

export default function CreateExamPage() {
    const [examTitle, setExamTitle] = useState("");
    const [duration, setDuration] = useState("30");
    const [questions, setQuestions] = useState<Question[]>([
        { id: "1", text: "", options: ["", "", "", ""], correctAnswer: 0 }
    ]);
    const [isSaved, setIsSaved] = useState(false);

    const addQuestion = () => {
        setQuestions([
            ...questions,
            { id: Math.random().toString(), text: "", options: ["", "", "", ""], correctAnswer: 0 }
        ]);
    };

    const removeQuestion = (id: string) => {
        if (questions.length > 1) {
            setQuestions(questions.filter(q => q.id !== id));
        }
    };

    const updateQuestion = (id: string, text: string) => {
        setQuestions(questions.map(q => q.id === id ? { ...q, text } : q));
    };

    const updateOption = (qId: string, optIdx: number, val: string) => {
        setQuestions(questions.map(q => {
            if (q.id === qId) {
                const newOptions = [...q.options];
                newOptions[optIdx] = val;
                return { ...q, options: newOptions };
            }
            return q;
        }));
    };

    const setCorrect = (qId: string, optIdx: number) => {
        setQuestions(questions.map(q => q.id === qId ? { ...q, correctAnswer: optIdx } : q));
    };

    const handleSave = () => {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    return (
        <div className="space-y-10 pb-20 max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-200">
                        <Plus size={30} />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-zinc-900 mb-1 italic">إنشاء اختبار جديد</h1>
                        <p className="text-zinc-500 font-medium italic">قم ببناء اختباراتك التعليمية بطريقة سهلة وتفاعلية.</p>
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={handleSave}
                        className="h-14 px-10 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-3 active:scale-95"
                    >
                        {isSaved ? <Check size={20} /> : <Save size={20} />}
                        {isSaved ? "تم الحفظ بنجاح" : "حفظ الاختبار"}
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Content: Questions Editor */}
                <div className="lg:col-span-2 space-y-6 text-right">
                    <AnimatePresence>
                        {questions.map((q, qIdx) => (
                            <motion.div
                                key={q.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-sm overflow-hidden"
                            >
                                <div className="bg-zinc-50/50 p-6 flex justify-between items-center border-b border-zinc-50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black">
                                            {qIdx + 1}
                                        </div>
                                        <span className="font-black text-zinc-900 italic">السؤال</span>
                                    </div>
                                    <button
                                        onClick={() => removeQuestion(q.id)}
                                        className="p-2 text-zinc-300 hover:text-rose-500 transition-colors"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>

                                <div className="p-8 space-y-6">
                                    <div className="space-y-3">
                                        <label className="text-sm font-black text-zinc-500 mr-2 italic">نص السؤال</label>
                                        <textarea
                                            value={q.text}
                                            onChange={(e) => updateQuestion(q.id, e.target.value)}
                                            placeholder="اكتب السؤال هنا... (مثال: ما هو الإجراء الأول عند حدوث إغماء؟)"
                                            className="w-full bg-zinc-50 border border-zinc-100 rounded-[1.5rem] p-5 outline-none focus:border-indigo-600 transition-all font-bold min-h-[100px]"
                                        />
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        {q.options.map((opt, oIdx) => (
                                            <div
                                                key={oIdx}
                                                className={`relative group p-1 rounded-2xl border-2 transition-all ${q.correctAnswer === oIdx ? 'border-emerald-500 bg-emerald-50/20' : 'border-zinc-100 hover:border-zinc-200'
                                                    }`}
                                            >
                                                <input
                                                    type="text"
                                                    value={opt}
                                                    onChange={(e) => updateOption(q.id, oIdx, e.target.value)}
                                                    placeholder={`الاختيار ${oIdx + 1}`}
                                                    className="w-full h-12 bg-transparent pr-4 pl-10 outline-none font-bold text-sm"
                                                />
                                                <button
                                                    onClick={() => setCorrect(q.id, oIdx)}
                                                    className={`absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-all ${q.correctAnswer === oIdx ? 'bg-emerald-500 text-white' : 'bg-zinc-100 text-zinc-400 opacity-0 group-hover:opacity-100'
                                                        }`}
                                                >
                                                    <CheckCircle2 size={16} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    <button
                        onClick={addQuestion}
                        className="w-full py-8 border-4 border-dashed border-zinc-200 rounded-[2.5rem] flex items-center justify-center gap-3 text-zinc-400 hover:text-indigo-600 hover:border-indigo-200 transition-all font-black"
                    >
                        <Plus size={24} />
                        أضف سؤالاً جديداً
                    </button>
                </div>

                {/* Sidebar: Settings */}
                <div className="space-y-6 text-right">
                    <div className="bg-white rounded-[2.5rem] p-8 border border-zinc-100 shadow-sm space-y-8 sticky top-28">
                        <div className="flex items-center gap-3 border-b border-zinc-50 pb-6 mb-2">
                            <Settings2 className="text-zinc-400" />
                            <h3 className="font-black text-xl italic">إعدادات الاختبار</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-black text-zinc-500 italic mr-1">اسم الاختبار</label>
                                <div className="relative">
                                    <FileText className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                    <input
                                        type="text"
                                        value={examTitle}
                                        onChange={(e) => setExamTitle(e.target.value)}
                                        placeholder="مثال: أساسيات التمريض 1"
                                        className="w-full h-12 bg-zinc-50 border border-zinc-100 rounded-xl pr-12 outline-none focus:border-indigo-600 transition-all font-bold text-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-black text-zinc-500 italic mr-1">المدة الزمنية (بالدقائق)</label>
                                <div className="relative">
                                    <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-300 w-5 h-5" />
                                    <input
                                        type="number"
                                        value={duration}
                                        onChange={(e) => setDuration(e.target.value)}
                                        className="w-full h-12 bg-zinc-50 border border-zinc-100 rounded-xl pr-12 outline-none focus:border-indigo-600 transition-all font-bold text-sm"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-black text-zinc-500 italic mr-1">تنسيق الأسئلة</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button className="h-11 bg-zinc-900 text-white text-xs font-black rounded-xl">أهلاً بك</button>
                                    <button className="h-11 bg-zinc-100 text-zinc-600 text-xs font-black rounded-xl">عشوائي</button>
                                </div>
                            </div>
                        </div>

                        <div className="bg-indigo-50/50 p-6 rounded-[2rem] border border-indigo-100">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm font-black text-indigo-900">ملخص الاختبار</span>
                                <HelpCircle className="text-indigo-300 w-4 h-4" />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-zinc-500 italic">
                                    <span>عدد الأسئلة:</span>
                                    <span className="text-indigo-600 font-black">{questions.length}</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold text-zinc-500 italic">
                                    <span>إجمالي الدرجات:</span>
                                    <span className="text-indigo-600 font-black">{questions.length * 5}</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <button className="w-full h-14 bg-zinc-50 text-zinc-400 font-black rounded-2xl flex items-center justify-center gap-2 cursor-not-allowed">
                                <X size={20} />
                                إلغاء التغييرات
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
