import { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function Chatbot() {
  const [msgs, setMsgs] = useState<any[]>([]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [open, setOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = async () => {
    if (!text.trim()) return;

    const userMsg = text;
    setText("");
    setMsgs(prev => [...prev, { from: "user", text: userMsg }]);
    setTyping(true);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: userMsg
      });
      setMsgs(prev => [...prev, { from: "bot", text: res.data.reply }]);
    } catch {
      setMsgs(prev => [
        ...prev,
        { from: "bot", text: "❌ Server error. Please try again." }
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-full shadow-2xl font-bold tracking-wide"
      >
        🌿 AI Guide
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        />
      )}

      {/* Side Chat Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#0a0a0a] text-white z-50 transform transition-transform duration-500 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h3 className="text-lg font-bold tracking-wide">
            🌿 Jharkhand AI Guide
          </h3>
          <button
            onClick={() => setOpen(false)}
            className="text-white/60 hover:text-white text-xl"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 h-[calc(100%-160px)]">
          {msgs.map((m, i) => (
            <div
              key={i}
              className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                m.from === "user"
                  ? "ml-auto bg-emerald-600 text-white rounded-br-none"
                  : "mr-auto bg-white/10 text-white/80 rounded-bl-none"
              }`}
            >
              {m.text}
            </div>
          ))}

          {typing && (
            <div className="mr-auto bg-white/10 px-4 py-2 rounded-2xl text-xs text-white/50">
              Bot is typing...
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* Input */}
        <div className="px-4 py-4 border-t border-white/10">
          <textarea
            value={text}
            placeholder="Ask about Jharkhand tourism..."
            onChange={e => setText(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            disabled={typing}
            className="w-full resize-none bg-white/5 text-white placeholder-white/40 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
            rows={2}
          />

          <button
            onClick={send}
            disabled={typing}
            className="mt-3 w-full bg-emerald-600 hover:bg-emerald-500 py-3 rounded-xl font-bold tracking-wide disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
}
