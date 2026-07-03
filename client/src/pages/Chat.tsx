import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Plus,
  History,
  Heart,
  Settings,
  Copy,
  RotateCcw,
  Edit2,
  Square,
  Paperclip,
  Image,
  Mic,
  Volume2,
  Menu,
  X,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

interface ChatSession {
  id: string;
  title: string;
  timestamp: Date;
  isFavorite?: boolean;
}

export default function Chat() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([
    {
      id: "1",
      title: "Introduction",
      timestamp: new Date(),
      isFavorite: false,
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `I received your message: "${inputValue}". This is a demo response. In a real implementation, this would be powered by an AI model.`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const handleRegenerateMessage = (messageId: string) => {
    console.log("Regenerate message:", messageId);
  };

  const handleEditMessage = (messageId: string) => {
    console.log("Edit message:", messageId);
  };

  const handleNewChat = () => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: "Hello! I'm your AI assistant. How can I help you today?",
        timestamp: new Date(),
      },
    ]);
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: "New Chat",
      timestamp: new Date(),
    };
    setChatSessions((prev) => [newSession, ...prev]);
  };

  const handleToggleFavorite = (sessionId: string) => {
    setChatSessions((prev) =>
      prev.map((session) =>
        session.id === sessionId
          ? { ...session, isFavorite: !session.isFavorite }
          : session
      )
    );
  };

  return (
    <div className="h-screen flex bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 0 }}
        transition={{ duration: 0.3 }}
        className="hidden md:block border-r border-white/10 bg-black/30 backdrop-blur-md overflow-hidden"
      >
        <div className="w-280 h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-white/10">
            <Button
              onClick={handleNewChat}
              className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 gap-2"
            >
              <Plus className="w-4 h-4" />
              New Chat
            </Button>
          </div>

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <div className="text-xs font-semibold text-foreground/50 uppercase mb-4">
              Chat History
            </div>
            {chatSessions.map((session) => (
              <motion.div
                key={session.id}
                whileHover={{ x: 4 }}
                className="p-3 rounded-lg hover:bg-white/10 cursor-pointer transition-all duration-300 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm truncate flex-1">{session.title}</span>
                  <button
                    onClick={() => handleToggleFavorite(session.id)}
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        session.isFavorite
                          ? "fill-red-500 text-red-500"
                          : "text-foreground/50"
                      }`}
                    />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar Footer */}
          <div className="border-t border-white/10 p-4 space-y-2">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2"
            >
              <Settings className="w-4 h-4" />
              Settings
            </Button>
            <div className="text-xs text-foreground/50 p-2">
              {user?.name || "User"}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-white/10 bg-black/30 backdrop-blur-md p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
            >
              {sidebarOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
            <h1 className="text-lg font-semibold">AI Chat</h1>
          </div>
          <Button
            variant="ghost"
            onClick={() => setLocation("/dashboard")}
          >
            Dashboard
          </Button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-2xl group ${
                    message.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white"
                        : "glass"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>

                  {/* Message Actions */}
                  {message.role === "assistant" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <button
                        onClick={() => handleCopyMessage(message.content)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
                        title="Copy"
                      >
                        <Copy className="w-4 h-4 text-foreground/60" />
                      </button>
                      <button
                        onClick={() => handleRegenerateMessage(message.id)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
                        title="Regenerate"
                      >
                        <RotateCcw className="w-4 h-4 text-foreground/60" />
                      </button>
                      <button
                        onClick={() => handleEditMessage(message.id)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4 text-foreground/60" />
                      </button>
                      <button
                        className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
                        title="Read aloud"
                      >
                        <Volume2 className="w-4 h-4 text-foreground/60" />
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="glass rounded-2xl px-4 py-3">
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.1,
                        repeat: Infinity,
                      }}
                      className="w-2 h-2 rounded-full bg-cyan-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-white/10 bg-black/30 backdrop-blur-md p-4">
          <div className="max-w-4xl mx-auto space-y-3">
            {/* File Upload Hints */}
            <div className="flex gap-2 px-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300" title="Upload file">
                <Paperclip className="w-5 h-5 text-foreground/60" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300" title="Upload image">
                <Image className="w-5 h-5 text-foreground/60" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300" title="Voice input">
                <Mic className="w-5 h-5 text-foreground/60" />
              </button>
            </div>

            {/* Input Field */}
            <div className="flex gap-3 glass rounded-xl p-1">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Type your message... (Shift+Enter for new line)"
                className="border-0 bg-transparent focus-visible:ring-0 text-foreground placeholder:text-foreground/50"
              />
              {isLoading ? (
                <button className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300">
                  <Square className="w-5 h-5 text-cyan-400" />
                </button>
              ) : (
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300 disabled:opacity-50"
                >
                  <Send className="w-5 h-5 text-cyan-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
