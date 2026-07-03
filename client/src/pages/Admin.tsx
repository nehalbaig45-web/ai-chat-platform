import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Users,
  BarChart3,
  DollarSign,
  Settings,
  Trash2,
  Shield,
  ChevronRight,
} from "lucide-react";

type AdminTab = "users" | "analytics" | "revenue" | "settings";

interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
  status: "active" | "inactive";
  joinDate: string;
}

export default function Admin() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<AdminTab>("users");
  const [users, setUsers] = useState<AdminUser[]>([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "user",
      status: "active",
      joinDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "user",
      status: "active",
      joinDate: "2024-02-20",
    },
    {
      id: 3,
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
      status: "active",
      joinDate: "2023-12-01",
    },
  ]);

  // Check if user is admin
  if (!isAuthenticated || user?.role !== "admin") {
    setLocation("/");
    return null;
  }

  const tabs = [
    { id: "users" as const, label: "Users", icon: Users },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
    { id: "revenue" as const, label: "Revenue", icon: DollarSign },
    { id: "settings" as const, label: "Settings", icon: Settings },
  ];

  const handleDeleteUser = (userId: number) => {
    setUsers(users.filter((u) => u.id !== userId));
  };

  const handlePromoteUser = (userId: number) => {
    setUsers(
      users.map((u) =>
        u.id === userId ? { ...u, role: u.role === "admin" ? "user" : "admin" } : u
      )
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-white/10 bg-black/30 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="/" className="text-xl font-bold text-gradient">
              AI Chat
            </a>
            <span className="text-foreground/50 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Admin Panel
            </span>
          </div>
          <Button
            variant="outline"
            onClick={() => setLocation("/dashboard")}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-1"
          >
            <div className="glass rounded-xl p-4 space-y-2 sticky top-24">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white"
                        : "hover:bg-white/10 text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="md:col-span-3 space-y-6"
          >
            {/* Users Tab */}
            {activeTab === "users" && (
              <>
                <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">User Management</h2>
                    <Button className="bg-gradient-to-r from-purple-600 to-cyan-600">
                      Add User
                    </Button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-4 font-semibold">Name</th>
                          <th className="text-left py-3 px-4 font-semibold">Email</th>
                          <th className="text-left py-3 px-4 font-semibold">Role</th>
                          <th className="text-left py-3 px-4 font-semibold">Status</th>
                          <th className="text-left py-3 px-4 font-semibold">Join Date</th>
                          <th className="text-left py-3 px-4 font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((u) => (
                          <motion.tr
                            key={u.id}
                            variants={itemVariants}
                            className="border-b border-white/5 hover:bg-white/5 transition-all duration-300"
                          >
                            <td className="py-3 px-4">{u.name}</td>
                            <td className="py-3 px-4 text-foreground/70">{u.email}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-1 rounded text-xs font-semibold ${
                                  u.role === "admin"
                                    ? "bg-purple-500/20 text-purple-400"
                                    : "bg-blue-500/20 text-blue-400"
                                }`}
                              >
                                {u.role}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-1 rounded text-xs font-semibold ${
                                  u.status === "active"
                                    ? "bg-green-500/20 text-green-400"
                                    : "bg-red-500/20 text-red-400"
                                }`}
                              >
                                {u.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-foreground/70">{u.joinDate}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handlePromoteUser(u.id)}
                                  className="p-2 hover:bg-white/10 rounded transition-all duration-300"
                                  title="Toggle role"
                                >
                                  <Shield className="w-4 h-4 text-cyan-400" />
                                </button>
                                <button
                                  onClick={() => handleDeleteUser(u.id)}
                                  className="p-2 hover:bg-red-500/20 rounded transition-all duration-300"
                                  title="Delete user"
                                >
                                  <Trash2 className="w-4 h-4 text-red-400" />
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              </>
            )}

            {/* Analytics Tab */}
            {activeTab === "analytics" && (
              <>
                <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                  <h2 className="text-2xl font-bold mb-6">Analytics</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: "Total Users", value: "1,234" },
                      { label: "Active Users", value: "856" },
                      { label: "Messages Today", value: "12,456" },
                      { label: "Avg. Session Time", value: "14m 32s" },
                    ].map((stat, i) => (
                      <motion.div
                        key={i}
                        variants={itemVariants}
                        className="glass-dark rounded-lg p-4 text-center"
                      >
                        <p className="text-3xl font-bold text-gradient mb-2">
                          {stat.value}
                        </p>
                        <p className="text-sm text-foreground/70">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}

            {/* Revenue Tab */}
            {activeTab === "revenue" && (
              <>
                <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                  <h2 className="text-2xl font-bold mb-6">Revenue Dashboard</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                      { label: "Monthly Revenue", value: "$12,456" },
                      { label: "Total Revenue", value: "$234,567" },
                      { label: "Active Subscriptions", value: "456" },
                      { label: "Churn Rate", value: "2.3%" },
                    ].map((stat, i) => (
                      <motion.div
                        key={i}
                        variants={itemVariants}
                        className="glass-dark rounded-lg p-4 text-center"
                      >
                        <p className="text-3xl font-bold text-gradient mb-2">
                          {stat.value}
                        </p>
                        <p className="text-sm text-foreground/70">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <>
                <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                  <h2 className="text-2xl font-bold mb-6">System Settings</h2>
                  <div className="space-y-6">
                    {[
                      { label: "AI Model Selection", value: "GPT-4 Turbo" },
                      { label: "Max Messages Per Day", value: "1000" },
                      { label: "API Rate Limit", value: "100 req/min" },
                      { label: "Maintenance Mode", value: "Off" },
                    ].map((setting, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 glass-dark rounded-lg"
                      >
                        <p className="font-medium">{setting.label}</p>
                        <p className="text-foreground/70">{setting.value}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
