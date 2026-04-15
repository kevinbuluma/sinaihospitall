import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, User, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickPrompts = [
  "I have a headache",
  "I need maternity services",
  "My child has a fever",
  "I need a dental checkup",
  "I need an eye test",
  "What insurance do you accept?",
];

const getAIResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes("headache") || lower.includes("head"))
    return "I understand you're experiencing headaches. This could be tension-type, migraine, or related to other factors.\n\n**Recommended departments:**\n- 🧠 Neurology / General Medicine\n\n**Suggested doctors at Sinai Hospital:**\n- Dr. Grace Wanjiku — General Medicine (⭐ 4.9)\n- Dr. Peter Omondi — Internal Medicine (⭐ 4.7)\n\nWould you like me to help you book an appointment?";
  if (lower.includes("chest") || lower.includes("heart"))
    return "⚠️ **Chest pain requires immediate attention.**\n\nIf this is severe or sudden, please call our emergency line: **+254 700 123 456**\n\n**Recommended:**\n- ❤️ Cardiology — Dr. Susan Chebet (⭐ 4.8)\n- 🏥 Emergency Department (24/7)\n\nVisit Sinai Hospital, Ongata Rongai immediately for urgent care.";
  if (lower.includes("matern") || lower.includes("pregnan") || lower.includes("antenatal") || lower.includes("baby") && !lower.includes("child"))
    return "Congratulations! 🎉 Sinai Hospital offers comprehensive maternity services.\n\n**Services available:**\n- Antenatal care & regular check-ups\n- Ultrasound monitoring\n- Safe delivery services\n- Postnatal care\n- NHIF maternity cover accepted\n\n**Recommended doctor:**\n- Dr. Faith Njeri — Obstetrics & Gynecology (⭐ 4.9)\n\nWould you like to book an antenatal appointment?";
  if (lower.includes("fever") || lower.includes("child") || lower.includes("kid"))
    return "I'm sorry to hear about the fever. For children, monitoring is important.\n\n**Recommended department:**\n- 👶 Pediatrics\n\n**Suggested doctor at Sinai Hospital:**\n- Dr. Mary Akinyi — Pediatrician (⭐ 4.8)\n\n**Tips:** Keep the child hydrated and monitor temperature. Visit us for proper examination.\n\nWould you like to book an appointment?";
  if (lower.includes("dental") || lower.includes("tooth") || lower.includes("teeth"))
    return "Sinai Hospital offers complete dental services.\n\n**Services available:**\n- Dental check-ups & cleaning\n- Fillings & extractions\n- Cosmetic dentistry\n\n**Recommended doctor:**\n- Dr. Kevin Otieno — Dental (⭐ 4.5)\n\nWould you like to book a dental appointment?";
  if (lower.includes("eye") || lower.includes("optical") || lower.includes("vision"))
    return "We offer comprehensive optical services at Sinai Hospital.\n\n**Services available:**\n- Eye examinations\n- Vision testing\n- Prescription lenses\n\nVisit our optical clinic during working hours (Mon-Sat, 8AM-6PM).\n\nWould you like to book an appointment?";
  if (lower.includes("insurance") || lower.includes("nhif") || lower.includes("cover"))
    return "Sinai Hospital accepts the following insurance covers:\n\n✅ **NHIF** (Inpatient & Outpatient)\n✅ Jubilee Insurance\n✅ AAR Insurance\n✅ UAP Old Mutual\n✅ Britam Insurance\n✅ CIC Insurance\n✅ And many more!\n\nBring your insurance card when visiting. Contact us at **+254 700 123 456** to confirm your specific cover.";
  return "Thank you for reaching out to Sinai Hospital, Ongata Rongai. 🏥\n\nBased on your description, I'd recommend starting with a **General Medicine** consultation.\n\n**Suggested doctors:**\n- Dr. Grace Wanjiku — General Medicine (⭐ 4.9)\n- Dr. Ann Wambui — Family Medicine (⭐ 4.7)\n\nWe accept NHIF and all major insurance covers. Would you like me to help you book an appointment?";
};

const AIAssistant = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Habari! 👋 I'm **MediAI**, your intelligent health assistant at **Sinai Hospital, Ongata Rongai**. 🩺\n\nDescribe your symptoms and I'll recommend the right department and doctor for you. I can also help with insurance queries and appointment booking.\n\nHow can I help you today?",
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
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setIsTyping(true);

    setTimeout(() => {
      const reply = getAIResponse(msg);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen pt-32 pb-8 flex flex-col">
      <div className="container mx-auto px-4 flex-1 flex flex-col max-w-3xl">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-primary font-medium mb-3">
            <Sparkles className="w-4 h-4" />
            AI-Powered Health Assistant
          </div>
          <h1 className="font-display text-2xl font-bold">MediAI — Sinai Hospital</h1>
          <p className="text-sm text-muted-foreground">Get instant health guidance & doctor recommendations</p>
        </motion.div>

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

          <div className="flex gap-2 mt-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Describe your symptoms or ask a question..."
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
