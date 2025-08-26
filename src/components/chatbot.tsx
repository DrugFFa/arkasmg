
"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { chatbotFAQ } from "@/ai/flows/chatbot-faq";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Bot, Loader2, MessageSquare, Send, User } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
  imageUrls?: string[];
  id: string;
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input, id: crypto.randomUUID() };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const { responses } = await chatbotFAQ({ query: currentInput });
      const assistantMessages: Message[] = responses.map(response => ({
        role: "assistant",
        content: response.text ?? "",
        imageUrls: response.imageUrls,
        id: crypto.randomUUID(),
      }));

      // To make it feel more like a conversation, we can add a small delay between each message.
      for (let i = 0; i < assistantMessages.length; i++) {
        setTimeout(() => {
            setMessages((prev) => [...prev, assistantMessages[i]]);
            if (i === assistantMessages.length - 1) {
              setIsLoading(false);
            }
        }, i * 500);
      }
      if (assistantMessages.length === 0) {
        setIsLoading(false);
      }

    } catch (error) {
      const errorMessage: Message = {
        role: "assistant",
        content: "Maaf, terjadi kesalahan. Silakan coba lagi.",
        id: crypto.randomUUID(),
      };
      setMessages((prev) => [...prev, errorMessage]);
      console.error("Chatbot error:", error);
      setIsLoading(false);
    }
  };
  
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button className="fixed bottom-4 right-4 h-16 w-16 rounded-full shadow-lg bg-primary hover:bg-primary/90" size="icon">
          <MessageSquare className="h-8 w-8 text-primary-foreground" />
          <span className="sr-only">Open Chatbot</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full max-w-lg flex flex-col p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle className="flex items-center gap-2 font-headline">
            <Bot />
            Bantuan ArkaBot
          </SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full" ref={scrollAreaRef}>
                <div className="p-4 space-y-4">
                    <div className="flex items-start gap-3">
                        <Avatar className="w-8 h-8 border">
                            <AvatarFallback className="bg-muted"><Bot size={20} /></AvatarFallback>
                        </Avatar>
                        <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                            <p className="text-sm">Selamat datang di layanan informasi Bimbel Arka. Saya adalah asisten virtual (bot) yang dapat menjawab pertanyaan umum (FAQ). Untuk informasi lebih lanjut dan proses pendaftaran, silakan hubungi admin kami di nomor 0812-3423-4674. Ada yang bisa saya bantu?</p>
                        </div>
                    </div>
                    {messages.map((message) => (
                    <div
                        key={message.id}
                        className={cn(
                        "flex items-start gap-3",
                        message.role === "user" && "justify-end"
                        )}
                    >
                        {message.role === "assistant" && (
                        <Avatar className="w-8 h-8 border">
                            <AvatarFallback className="bg-muted"><Bot size={20} /></AvatarFallback>
                        </Avatar>
                        )}
                        <div
                        className={cn(
                            "rounded-lg p-3 max-w-[80%] text-sm",
                            message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        )}
                        >
                          {message.content && <p dangerouslySetInnerHTML={{ __html: message.content.replace(/\n/g, '<br />') }} />}
                          {message.imageUrls && message.imageUrls.length > 0 && (
                            <div className="mt-2 space-y-2">
                              {message.imageUrls.map((url, i) => (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img 
                                  key={i}
                                  src={url} 
                                  alt={`Pricelist Bimbel Arka ${i + 1}`}
                                  className="rounded-md w-full h-auto"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                        {message.role === "user" && (
                        <Avatar className="w-8 h-8 border">
                             <AvatarFallback className="bg-primary text-primary-foreground"><User size={20} /></AvatarFallback>
                        </Avatar>
                        )}
                    </div>
                    ))}
                    {isLoading && (
                    <div className="flex items-start gap-3">
                         <Avatar className="w-8 h-8 border">
                            <AvatarFallback className="bg-muted"><Bot size={20} /></AvatarFallback>
                        </Avatar>
                        <div className="bg-muted rounded-lg p-3 max-w-[80%] flex items-center">
                            <Loader2 className="h-5 w-5 animate-spin" />
                        </div>
                    </div>
                    )}
                </div>
            </ScrollArea>
        </div>
        <div className="p-4 border-t bg-background">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanyakan sesuatu..."
              autoComplete="off"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
