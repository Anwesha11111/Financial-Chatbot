import { useState, useRef, useEffect } from "react";
import { Sidebar } from "@/components/sidebar";
import { ChatBubble, TypingIndicator } from "@/components/chat-bubble";
import { Message, mockChatResponse } from "@/lib/mock-ai";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SendHorizontal, Menu, Sparkles, ArrowUp, PieChart, TrendingUp } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import logo from "@assets/generated_images/minimalist_geometric_logo_of_a_shield_combined_with_a_brain_or_circuit_node,_representing_safe_financial_ai..png";

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I'm FinBot. I can help you understand financial concepts like budgeting, investing, or managing debt. What's on your mind today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Get bot response
    const responseText = await mockChatResponse(userMsg.content);
    
    const botMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: responseText,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, botMsg]);
  };

  const handleQuickAction = (text: string) => {
    setInputValue(text);
    // Optional: auto-send
    // handleSendMessage(); 
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-[280px] flex-shrink-0 h-full">
        <Sidebar className="h-full" />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md overflow-hidden">
                <img src={logo} alt="FinBot" className="w-full h-full object-cover" />
            </div>
            <span className="font-heading font-bold text-lg">FinBot</span>
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[280px] border-r border-sidebar-border">
              <Sidebar />
            </SheetContent>
          </Sheet>
        </header>

        {/* Chat Area */}
        <ScrollArea className="flex-1 p-4 md:p-8">
          <div className="max-w-3xl mx-auto space-y-6 pb-20">
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 md:p-6 bg-background/80 backdrop-blur-md border-t border-border/50">
          <div className="max-w-3xl mx-auto">
            {messages.length === 1 && (
               <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
                 <Button 
                   variant="outline" 
                   size="sm" 
                   className="rounded-full bg-card hover:bg-primary/5 border-border/60 text-muted-foreground whitespace-nowrap"
                   onClick={() => handleQuickAction("How do I start investing?")}
                 >
                   <Sparkles className="w-3 h-3 mr-2 text-accent" />
                   How to start investing?
                 </Button>
                 <Button 
                   variant="outline" 
                   size="sm" 
                   className="rounded-full bg-card hover:bg-primary/5 border-border/60 text-muted-foreground whitespace-nowrap"
                   onClick={() => handleQuickAction("Explain the 50/30/20 rule")}
                 >
                   <PieChart className="w-3 h-3 mr-2 text-primary" />
                   Explain 50/30/20 rule
                 </Button>
                 <Button 
                   variant="outline" 
                   size="sm" 
                   className="rounded-full bg-card hover:bg-primary/5 border-border/60 text-muted-foreground whitespace-nowrap"
                   onClick={() => handleQuickAction("What is a good credit score?")}
                 >
                   <TrendingUp className="w-3 h-3 mr-2 text-chart-4" />
                   Good credit score?
                 </Button>
               </div>
            )}

            <form 
              onSubmit={handleSendMessage}
              className="relative flex items-center gap-2 bg-card border border-input shadow-sm rounded-3xl p-2 focus-within:ring-2 focus-within:ring-ring/20 focus-within:border-ring transition-all"
            >
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about budgeting, investing, or saving..."
                className="flex-1 border-0 shadow-none focus-visible:ring-0 bg-transparent pl-4 h-12 text-base"
                disabled={isTyping}
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={!inputValue.trim() || isTyping}
                className={cn(
                  "h-10 w-10 rounded-full shrink-0 transition-all duration-200",
                  inputValue.trim() ? "bg-primary hover:bg-primary/90" : "bg-muted text-muted-foreground"
                )}
              >
                <ArrowUp className="w-5 h-5" />
              </Button>
            </form>
            <p className="text-center text-[10px] text-muted-foreground mt-3">
              FinBot uses the Flan-T5 model for educational purposes only. Not financial advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
