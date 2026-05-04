import React, { useState } from 'react';
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestedActions?: string[];
}
export function useSupportChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: '1',
    role: 'assistant',
    content: "Hey! I'm here to help. What can I assist you with today?",
    timestamp: new Date(),
    suggestedActions: ['How do I apply to shows?', 'Payment questions', 'Account settings', 'Technical issue']
  }]);
  const [isTyping, setIsTyping] = useState(false);
  const sendMessage = async (content: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    // Simulate AI response
    setIsTyping(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    const response = generateResponse(content);
    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response.message,
      timestamp: new Date(),
      suggestedActions: response.actions
    };
    setMessages(prev => [...prev, assistantMessage]);
    setIsTyping(false);
  };
  const generateResponse = (userMessage: string): {
    message: string;
    actions?: string[];
  } => {
    const lower = userMessage.toLowerCase();
    // Application questions
    if (lower.includes('apply') || lower.includes('application')) {
      return {
        message: "To apply to a show:\n\n1. Browse available openings\n2. Click on a show that interests you\n3. Hit 'Apply Now' and fill out your info\n4. The promoter will review and get back to you\n\nYou can track all your applications in your dashboard. Need help with anything specific?",
        actions: ['View my applications', 'Browse shows', 'Talk to a human']
      };
    }
    // Payment questions
    if (lower.includes('payment') || lower.includes('pay') || lower.includes('money')) {
      return {
        message: "Payment questions are important! Here's what you should know:\n\n• Artists: You get paid directly by the promoter after the show\n• Promoters: Subscription fees are charged monthly/annually\n• All payments are secure and processed through Stripe\n\nWhat specifically do you need help with?",
        actions: ['View payment history', 'Update payment method', 'Talk to a human']
      };
    }
    // Account/settings
    if (lower.includes('account') || lower.includes('setting') || lower.includes('profile')) {
      return {
        message: 'Account settings can be found in Settings (top right menu). From there you can:\n\n• Update your profile\n• Manage notifications\n• Change subscription\n• Update payment info\n\nNeed help with something specific?',
        actions: ['Go to settings', 'Change password', 'Talk to a human']
      };
    }
    // Technical issues
    if (lower.includes('bug') || lower.includes('error') || lower.includes('broken') || lower.includes('not working')) {
      return {
        message: "Sorry you're having technical trouble! Can you tell me:\n\n1. What were you trying to do?\n2. What happened instead?\n3. What device/browser are you using?\n\nThis helps me understand the issue better. Or I can connect you with our tech team right away.",
        actions: ['Describe the issue', 'Talk to a human', 'Check system status']
      };
    }
    // Subscription questions
    if (lower.includes('subscription') || lower.includes('upgrade') || lower.includes('plan')) {
      return {
        message: 'We have different plans for artists and promoters:\n\n• Bronze (Free): Basic features\n• Silver: More applications + analytics\n• Gold: Priority support + advanced tools\n• Platinum: Everything + white-glove service\n\nWant to see detailed pricing or upgrade?',
        actions: ['View pricing', 'Upgrade now', 'Compare plans']
      };
    }
    // Default response
    return {
      message: 'I want to make sure I understand your question correctly. Could you tell me a bit more about what you need help with? Or I can connect you with a human who can assist.',
      actions: ['How do I apply to shows?', 'Payment questions', 'Account settings', 'Talk to a human']
    };
  };
  const reset = () => {
    setMessages([{
      id: '1',
      role: 'assistant',
      content: "Hey! I'm here to help. What can I assist you with today?",
      timestamp: new Date(),
      suggestedActions: ['How do I apply to shows?', 'Payment questions', 'Account settings', 'Technical issue']
    }]);
  };
  return {
    messages,
    isTyping,
    sendMessage,
    reset
  };
}