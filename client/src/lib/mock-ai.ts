import { useState, useEffect } from "react";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// Simulated Flan-T5 responses for financial literacy
const KNOWLEDGE_BASE = [
  {
    keywords: ["budget", "spending", "expense", "track"],
    response: "Budgeting is the foundation of financial health. A popular method is the 50/30/20 rule: allocate 50% of your income to needs, 30% to wants, and 20% to savings and debt repayment. Would you like me to help you set up a simple monthly budget template?",
  },
  {
    keywords: ["invest", "stock", "market", "share", "bond", "etf"],
    response: "Investing is how you grow wealth over time. Stocks represent ownership in a company, while bonds are loans to a company or government. For beginners, low-cost Index Funds or ETFs (Exchange Traded Funds) are often recommended because they offer instant diversification. Remember, all investing carries risk.",
  },
  {
    keywords: ["save", "saving", "emergency", "fund"],
    response: "Building an emergency fund is crucial. Aim to save 3-6 months of living expenses in a high-yield savings account. This protects you from unexpected events without forcing you into debt. Start small—even $50 a month adds up over time.",
  },
  {
    keywords: ["debt", "loan", "credit", "card", "interest"],
    response: "Managing debt effectively can save you thousands. Two common strategies are the 'Avalanche Method' (paying off highest interest rates first to save money) and the 'Snowball Method' (paying off smallest balances first for psychological wins). Which approach sounds more appealing to you?",
  },
  {
    keywords: ["compound", "interest", "growth"],
    response: "Compound interest is often called the 'eighth wonder of the world'. It's interest on your interest. If you invest $100 a month at 7% annual return, in 30 years you'd have over $113,000, despite only contributing $36,000. Time is your best asset.",
  },
  {
    keywords: ["retirement", "401k", "ira", "pension"],
    response: "Planning for retirement early is powerful. If your employer offers a 401(k) match, try to contribute at least enough to get the full match—it's essentially free money. IRAs (Individual Retirement Accounts) are another great tax-advantaged way to save.",
  },
  {
    keywords: ["score", "fico"],
    response: "Your credit score affects your ability to borrow money and the interest rates you'll pay. Factors include payment history (35%), amounts owed (30%), length of credit history (15%), new credit (10%), and credit mix (10%). Paying bills on time is the best way to improve it.",
  },
];

const DEFAULT_RESPONSE = "I'm a financial literacy AI trained on the Flan-T5 model. I can help explain concepts like budgeting, investing, debt management, and retirement planning. Could you clarify your question about finance?";

export async function mockChatResponse(userMessage: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerMsg = userMessage.toLowerCase();
      const match = KNOWLEDGE_BASE.find((item) =>
        item.keywords.some((k) => lowerMsg.includes(k))
      );
      resolve(match ? match.response : DEFAULT_RESPONSE);
    }, 800 + Math.random() * 1000); // Simulate 0.8s - 1.8s latency
  });
}
