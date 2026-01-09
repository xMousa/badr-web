"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    MessageCircle,
    X,
    Send,
    User,
    ShieldCheck,
    Circle,
    Loader2
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface Message {
    id: string;
    text: string;
    sender: "user" | "admin";
    timestamp: string;
}

export default function LiveSupport({ isAdmin = false }: { isAdmin?: boolean }) {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        { id: "1", text: isAdmin ? "أهلاً بك في نظام الدعم الإداري" : "أهلاً بك في أكاديمية بدر، كيف يمكننا مساعدتك؟", sender: isAdmin ? "user" : "admin", timestamp: "10:00 ص" }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: message,
            sender: "user",
            timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
        };

        setMessages([...messages, newMessage]);
        setMessage("");

        // Simulate WebSocket response
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            const adminReply: Message = {
                id: (Date.now() + 1).toString(),
                text: isAdmin ? "تم استلام ملاحظتك الفنية جارِ المراجعة" : "سيقوم أحد موظفينا بالرد عليك قريباً",
                sender: "admin",
                timestamp: new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, adminReply]);
        }, 2000);
    };

    return (
        <div className="fixed bottom-10 left-10 z-[200] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: "bottom left" }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="mb-6 w-96 bg-white rounded-[2.5rem] shadow-2xl border border-zinc-100 overflow-hidden flex flex-col h-[500px]"
                    >
                        {/* Header */}
                        <div className={`p-6 text-white flex justify-between items-center ${isAdmin ? 'bg-zinc-900' : 'bg-primary'}`}>
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                                        {isAdmin ? <ShieldCheck size={20} /> : <User size={20} />}
                                    </div>
                                    <Circle className="absolute -top-1 -right-1 w-3 h-3 fill-emerald-500 text-emerald-500 border-2 border-primary" />
                                </div>
                                <div className="text-right" dir="rtl">
                                    <h4 className="font-black text-sm leading-none mb-1">{isAdmin ? "الدعم الفني للإدارة" : "دعم الأكاديمية"}</h4>
                                    <span className="text-[10px] font-bold opacity-70">متصل الآن</span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div
                            ref={scrollRef}
                            className="flex-grow p-6 overflow-y-auto space-y-4 bg-zinc-50"
                            dir="rtl"
                        >
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-bold shadow-sm ${msg.sender === "user"
                                            ? (isAdmin ? "bg-zinc-900 text-white rounded-br-none" : "bg-primary text-white rounded-br-none")
                                            : "bg-white text-zinc-700 rounded-bl-none border border-zinc-100"
                                        }`}>
                                        {msg.text}
                                        <p className={`text-[9px] mt-1 opacity-50 ${msg.sender === "user" ? "text-left" : "text-right"}`}>{msg.timestamp}</p>
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-zinc-100 flex gap-1">
                                        <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce" />
                                        <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                                        <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-4 bg-white border-t border-zinc-100 flex gap-2">
                            <input
                                type="text"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="اكتب رسالتك هنا..."
                                className="flex-grow h-12 bg-zinc-50 border-none rounded-xl px-4 text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 text-right"
                                dir="rtl"
                            />
                            <button
                                type="submit"
                                className={`w-12 h-12 flex items-center justify-center rounded-xl text-white shadow-lg transition-all active:scale-90 ${isAdmin ? 'bg-zinc-900 shadow-zinc-200' : 'bg-primary shadow-primary/20'}`}
                            >
                                <Send size={18} className="rotate-180" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl relative ${isAdmin ? 'bg-zinc-900 border-4 border-white' : 'bg-primary border-4 border-white shadow-primary/30'}`}
            >
                {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 border-2 border-white rounded-full text-[10px] font-black flex items-center justify-center">1</span>
                )}
            </motion.button>
        </div>
    );
}
