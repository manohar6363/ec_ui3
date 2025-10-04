"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { MessageSquare, X, Send, Loader2, Bot, User } from "lucide-react";
import { aiChatbotProductSuggestions } from "@/ai/flows/ai-chatbot-product-suggestions";
import type { ChatMessage, Product } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/auth-context";

function ProductSuggestion({ product }: { product: Product }) {
    return (
        <Link href={`/products/${product.id}`} className="block my-2" target="_blank" rel="noopener noreferrer">
            <Card className="flex gap-4 p-2 hover:bg-secondary/50 transition-colors">
                <div className="relative w-16 h-16 flex-shrink-0">
                    <Image src={product.image || `https://picsum.photos/seed/${product.id}/100/100`} alt={product.name} fill className="rounded-md object-cover" />
                </div>
                <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>
                    <p className="font-bold text-sm mt-1">${product.price.toString()}</p>
                </div>
            </Card>
        </Link>
    )
}

export default function Chatbot() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && scrollAreaRef.current) {
        setTimeout(() => scrollAreaRef.current?.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' }), 100);
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const chatHistory = messages.map(m => ({role: m.role, content: m.content}));
      const response = await aiChatbotProductSuggestions({ query: input, chatHistory });
      
      const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: response.reply,
          productSuggestions: response.productSuggestions as Product[] | undefined
      };
      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
        const errorMessage: ChatMessage = { role: 'assistant', content: 'Sorry, I am having trouble connecting. Please try again later.' };
        setMessages((prev) => [...prev, errorMessage]);
        console.error("Chatbot error:", error);
    } finally {
        setIsLoading(false);
    }
  };

  if (!user) return null;

  if (!isOpen) {
    return (
      <Button
        className="fixed bottom-4 right-4 rounded-full w-16 h-16 shadow-lg animate-in fade-in zoom-in-95"
        onClick={() => setIsOpen(true)}
        aria-label="Open Chat"
      >
        <MessageSquare className="h-8 w-8" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-[calc(100vw-2rem)] max-w-sm h-[70vh] max-h-[700px] flex flex-col shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-5">
      <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
            <Bot className="text-primary"/>
            <CardTitle className="text-lg">AI Assistant</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}><X className="h-4 w-4" /></Button>
      </CardHeader>
      <CardContent className="p-0 flex-grow overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="space-y-4 p-4">
            {messages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                    {msg.role === 'assistant' && <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Bot className="w-5 h-5 text-primary"/></div>}
                    <div className={`p-3 rounded-lg max-w-[85%] ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        {msg.productSuggestions && msg.productSuggestions.map(p => <ProductSuggestion key={p.id} product={p}/>)}
                    </div>
                    {msg.role === 'user' && <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0"><User className="w-5 h-5 text-secondary-foreground"/></div>}
                </div>
            ))}
            {isLoading && <div className="flex items-start gap-3"><div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Bot className="w-5 h-5 text-primary"/></div><div className="p-3 rounded-lg bg-secondary"><Loader2 className="w-5 h-5 animate-spin text-muted-foreground" /></div></div>}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-2 border-t">
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex w-full items-center space-x-2">
            <Input 
                placeholder="Ask about products..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading}><Send className="h-4 w-4" /></Button>
        </form>
      </CardFooter>
    </Card>
  );
}
