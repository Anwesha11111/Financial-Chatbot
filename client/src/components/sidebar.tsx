import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Plus, MessageSquare, Settings, PieChart, TrendingUp, Shield, LogOut } from "lucide-react";
import logo from "@assets/generated_images/minimalist_geometric_logo_of_a_shield_combined_with_a_brain_or_circuit_node,_representing_safe_financial_ai..png";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  return (
    <div className={cn("flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border", className)}>
      {/* Header */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg overflow-hidden bg-primary/20 flex items-center justify-center">
            <img src={logo} alt="FinBot" className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-lg tracking-tight">FinBot</h1>
          <p className="text-xs text-sidebar-foreground/60">Financial Literacy AI</p>
        </div>
      </div>

      {/* New Chat Action */}
      <div className="px-4 mb-6">
        <Button 
          variant="outline" 
          className="w-full justify-start gap-2 bg-sidebar-accent/50 border-sidebar-border hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sidebar-foreground transition-all shadow-none"
        >
          <Plus className="w-4 h-4" />
          New Conversation
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 space-y-6 overflow-y-auto">
        <div>
          <h3 className="text-xs font-medium text-sidebar-foreground/40 uppercase tracking-wider mb-3 px-2">Recent Chats</h3>
          <nav className="space-y-1">
            {["Budgeting Basics", "Compound Interest 101", "Debt Snowball vs Avalanche"].map((topic, i) => (
              <button
                key={i}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-md transition-colors text-left"
              >
                <MessageSquare className="w-4 h-4 opacity-70" />
                <span className="truncate">{topic}</span>
              </button>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="text-xs font-medium text-sidebar-foreground/40 uppercase tracking-wider mb-3 px-2">Suggested Topics</h3>
          <nav className="space-y-1">
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-md transition-colors text-left">
              <PieChart className="w-4 h-4 opacity-70" />
              <span>Portfolio Diversification</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-md transition-colors text-left">
              <TrendingUp className="w-4 h-4 opacity-70" />
              <span>Index Funds</span>
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground/80 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-md transition-colors text-left">
              <Shield className="w-4 h-4 opacity-70" />
              <span>Insurance Basics</span>
            </button>
          </nav>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-md transition-colors text-left">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
}
