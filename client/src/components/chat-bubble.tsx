import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Bot, User } from "lucide-react";
import { Message } from "@/lib/mock-ai";
import logo from "@assets/generated_images/minimalist_geometric_logo_of_a_shield_combined_with_a_brain_or_circuit_node,_representing_safe_financial_ai..png";

interface ChatBubbleProps {
  message: Message;
  isTyping?: boolean;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex w-full gap-3 mb-6",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {/* Bot Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 mt-1 rounded-full overflow-hidden border border-border bg-background shadow-sm flex items-center justify-center">
            <img src={logo} alt="FinBot" className="w-full h-full object-cover" />
        </div>
      )}

      <div
        className={cn(
          "max-w-[80%] md:max-w-[70%] px-5 py-3.5 text-sm md:text-base leading-relaxed shadow-sm",
          isUser
            ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
            : "bg-card text-card-foreground border border-border rounded-2xl rounded-tl-sm"
        )}
      >
        {message.content}
        <div
          className={cn(
            "text-[10px] mt-1.5 opacity-70",
            isUser ? "text-primary-foreground/80 text-right" : "text-muted-foreground text-left"
          )}
        >
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>

      {/* User Avatar (Optional - using icon for now) */}
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 mt-1 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
          <User className="w-4 h-4 text-primary" />
        </div>
      )}
    </motion.div>
  );
}

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex w-full gap-3 mb-6 justify-start"
    >
      <div className="flex-shrink-0 w-8 h-8 mt-1 rounded-full overflow-hidden border border-border bg-background shadow-sm flex items-center justify-center">
         <img src={logo} alt="FinBot" className="w-full h-full object-cover" />
      </div>
      <div className="bg-card border border-border px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1 h-[46px]">
        <span className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
        <span className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
        <span className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce" />
      </div>
    </motion.div>
  );
}
