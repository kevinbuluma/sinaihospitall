import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, User, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickPrompts = [
  "I have a headache",
  "Feeling chest pain",
  "Need a general checkup",
  "My child has a fever",
];

const getAIResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes("headache") || lower.includes("head"))
    return "I understand you're experiencing headaches. This could be tension-type, migraine, or related to other factors.\n\n**Recommended departments:**\n- 🧠 Neurology\n- 🩺 General Medicine\n\n**Suggested doctors:**\n- Dr. Sarah Chen — Neurologist (⭐ 4.9)\n- Dr. James Miller — Internal Medicine (⭐ 4.7)\n\nWould you like me to book an appointment with one of them?";
  if (lower.includes("chest") || lower.includes("heart"))
    return "⚠️ **Chest pain requires immediate attention.**\n\nIf this is severe or sudden, please call emergency services immediately.\n\n**Recommended departments:**\n- ❤️ Cardiology\n- 🏥 Emergency Medicine\n\n**Suggested doctors:**\n- Dr. Emily Park — Cardiologist (⭐ 4.9)\n\nShall I set up an urgent appointment?";
  if (lower.includes("fever") || lower.includes("child") || lower.includes("kid"))
    return "I'm sorry to hear about the fever. For children, monitoring is important.\n\n**Recommended departments:**\n- 👶 Pediatrics\n\n**Suggested doctors:**\n- Dr. Lisa Wong — Pediatrician (⭐ 4.8)\n\nWould you like to book an appointment?";
  return "Thank you for sharing your symptoms. Based on your description, I'd recommend starting with a **General Medicine** consultation.\n\n**Suggested doctors:**\n- Dr. James Miller — Internal Medicine (⭐ 4.7)\n- Dr. Rachel Adams — Family Medicine (⭐ 4.6)\n\nWould you like me to help you book an appointment?";
};

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm **MediAI**, your intelligent health assistant. 🩺\n\nDescribe your symptoms and I'll recommend the right department and doctor for you. How can I help today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");
    const userMsg: Message = { role: "user", content: msg };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const reply = getAIResponse(msg);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen pt-24 pb-8 flex flex-col">
      <div className="container mx-auto px-4 flex-1 flex flex-col max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-primary font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            AI-Powered Health Assistant
          </div>
          <h1 className="font-display text-2xl font-bold">MediAI Assistant</h1>
        </motion.div>

        {/* Chat */}
        <div className="flex-1 glass rounded-2xl p-4 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-4 h-4 text-accent" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-secondary rounded-2xl px-4 py-3 text-sm text-muted-foreground">
                  <span className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </motion.div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 mt-4 mb-2">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="px-3 py-1.5 rounded-xl glass text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex gap-2 mt-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Describe your symptoms..."
              className="flex-1 bg-secondary rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary/50 transition-all"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="w-11 h-11 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-40"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
