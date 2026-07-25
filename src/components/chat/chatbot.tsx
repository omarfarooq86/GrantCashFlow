"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MessageCircle, X, Send, Ticket, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hi! I'm the GrantCashFlow assistant. Ask me anything about grants, proposals, or using the platform." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTicket, setShowTicket] = useState(false);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketMessage, setTicketMessage] = useState("");
  const [ticketSending, setTicketSending] = useState(false);
  const [remaining, setRemaining] = useState(20);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", content: msg }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg }),
      });
      const data = await res.json();
      if (data.reply) {
        setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
        if (data.remaining !== undefined) setRemaining(data.remaining);
      } else {
        setMessages((m) => [...m, { role: "assistant", content: data.error || "Sorry, something went wrong." }]);
      }
    } catch {
      setMessages((m) => [...m, { role: "assistant", content: "Chat unavailable. Please try again or open a support ticket." }]);
    } finally {
      setLoading(false);
    }
  };

  const sendTicket = async () => {
    if (!ticketSubject || !ticketMessage) return;
    setTicketSending(true);
    try {
      const res = await fetch("/api/chat/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: ticketSubject, message: ticketMessage }),
      });
      if (res.ok) {
        toast.success("Ticket sent! We'll get back to you soon.");
        setShowTicket(false);
        setTicketSubject("");
        setTicketMessage("");
      } else {
        toast.error("Failed to send ticket.");
      }
    } catch { toast.error("Failed to send ticket."); }
    finally { setTicketSending(false); }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-violet-600 text-white shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300 cursor-pointer"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 rounded-2xl border border-violet-200/30 bg-white shadow-2xl shadow-primary/10 flex flex-col overflow-hidden transition-all duration-300 max-h-[600px]">
      {/* Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-primary to-violet-600 px-5 py-4 text-white">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          <span className="font-heading font-bold text-sm">GrantCashFlow Assistant</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-xs text-white/60 mr-2">{remaining} left</span>
          <button onClick={() => setShowTicket(!showTicket)} className="hover:bg-white/10 rounded-lg p-1.5 transition-colors cursor-pointer" title="Open support ticket">
            <Ticket className="h-4 w-4" />
          </button>
          <button onClick={() => setOpen(false)} className="hover:bg-white/10 rounded-lg p-1.5 transition-colors cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages or Ticket Form */}
      {showTicket ? (
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <p className="text-sm font-medium">Open a Support Ticket</p>
          <div className="space-y-2">
            <Label className="text-xs">Subject</Label>
            <Input placeholder="Brief description of your issue" value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} className="text-sm" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs">Message</Label>
            <Textarea placeholder="Describe your issue in detail..." value={ticketMessage} onChange={(e) => setTicketMessage(e.target.value)} rows={4} className="text-sm" />
          </div>
          <Button size="sm" className="w-full" onClick={sendTicket} disabled={ticketSending || !ticketSubject || !ticketMessage}>
            {ticketSending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...</> : <><Ticket className="mr-2 h-4 w-4" /> Send Ticket</>}
          </Button>
        </div>
      ) : (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-gradient-to-r from-primary to-violet-600 text-white rounded-br-md"
                    : "bg-violet-50 text-foreground/80 rounded-bl-md"
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-violet-50 rounded-2xl rounded-bl-md px-4 py-3">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t border-violet-100 p-3 flex gap-2">
            <Input
              placeholder="Ask about grants, proposals..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="text-sm border-0 bg-violet-50/50 focus-visible:ring-0"
              maxLength={500}
            />
            <Button size="icon" variant="ghost" onClick={sendMessage} disabled={loading || !input.trim()} className="text-primary hover:bg-violet-50">
              <Send className="h-4 w-4" />
            </Button>
          </div>
          {/* Support Ticket button always visible */}
          <div className="border-t border-violet-100 px-4 py-2">
            <button
              onClick={() => setShowTicket(!showTicket)}
              className="flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-foreground/50 hover:text-primary hover:bg-violet-50 transition-colors cursor-pointer"
            >
              <Ticket className="h-3.5 w-3.5" />
              {showTicket ? "Back to Chat" : "Talk to a Human — Open Support Ticket"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
