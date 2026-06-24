"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  LayoutDashboard,
  FolderKanban,
  Users,
  Inbox,
  Settings,
  LogOut,
  TrendingUp,
  ShieldCheck,
  ChevronRight,
  Plus,
  Trash2,
  Edit2,
  Calendar,
  DollarSign,
  UserCheck,
  Bell,
  Search,
  ArrowUpRight,
  Activity,
  CheckCircle2,
  FileText,
  UserPlus,
  Menu,
  X,
  PlusCircle,
  HelpCircle,
  Briefcase
} from "lucide-react";

interface AdminUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string | null;
}

interface Project {
  id: string;
  name: string;
  client: string;
  service: string;
  status: string;
  budget: string;
  dueDate: string;
}

interface Message {
  id: string;
  name: string;
  contact: string;
  service: string;
  message: string;
  date: string;
  status: "unread" | "read";
}

export default function AdminDashboard() {
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Local state mirrors for localStorage persistence
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  
  // Modals / forms states
  const [isUserFormOpen, setIsUserFormOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userRole, setUserRole] = useState("admin");
  const [userStatus, setUserStatus] = useState("active");

  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projName, setProjName] = useState("");
  const [projClient, setProjClient] = useState("");
  const [projService, setProjService] = useState("SEO");
  const [projStatus, setProjStatus] = useState("planning");
  const [projBudget, setProjBudget] = useState("");
  const [projDueDate, setProjDueDate] = useState("");

  // Route protection checking
  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== "undefined") {
      const loggedIn = sessionStorage.getItem("adminLoggedIn");
      const sessionUser = sessionStorage.getItem("adminUser");
      
      if (!loggedIn || !sessionUser) {
        router.push("/admin/login");
        return;
      }
      
      setCurrentUser(JSON.parse(sessionUser));

      // Load data structures
      const storedUsers = localStorage.getItem("techbyhit_users");
      if (storedUsers) setUsers(JSON.parse(storedUsers));

      const storedProjects = localStorage.getItem("techbyhit_projects");
      if (storedProjects) {
        setProjects(JSON.parse(storedProjects));
      } else {
        const defaultProjects = [
          {
            id: "p_1",
            name: "EcomRetail SEO Growth",
            client: "EcomRetail Solutions",
            service: "SEO",
            status: "active",
            budget: "₹15,000/mo",
            dueDate: "2026-10-15",
          },
          {
            id: "p_2",
            name: "TechSaaS Lead Acquisition",
            client: "TechSaaS Inc.",
            service: "PPC Ads",
            status: "active",
            budget: "₹18,000/mo",
            dueDate: "2026-09-30",
          },
        ];
        localStorage.setItem("techbyhit_projects", JSON.stringify(defaultProjects));
        setProjects(defaultProjects);
      }

      const storedMessages = localStorage.getItem("techbyhit_messages");
      if (storedMessages) {
        setMessages(JSON.parse(storedMessages));
      } else {
        const defaultMessages = [
          {
            id: "m_1",
            name: "Karan Johar",
            contact: "karan@brandltd.com",
            service: "SEO Retainer",
            message: "Interested in the organic search retainer package for our new website launch next month.",
            date: new Date().toLocaleDateString(),
            status: "unread",
          },
        ];
        localStorage.setItem("techbyhit_messages", JSON.stringify(defaultMessages));
        setMessages(defaultMessages as Message[]);
      }
    }
  }, [router]);

  if (!isMounted || !currentUser) {
    return (
      <div className="min-h-screen bg-[#0A0F1C] flex items-center justify-center text-xs font-semibold uppercase tracking-wider text-brand-muted-gray">
        Authenticating Node Session...
      </div>
    );
  }

  const handleLogout = () => {
    if (confirm("Are you sure you want to sign out?")) {
      sessionStorage.removeItem("adminLoggedIn");
      sessionStorage.removeItem("adminUser");
      router.push("/admin/login");
    }
  };

  // --- User management logic ---
  const saveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !userEmail) return;

    let updatedUsers = [...users];

    if (editingUserId) {
      updatedUsers = updatedUsers.map((u) =>
        u.id === editingUserId
          ? { ...u, name: userName, email: userEmail, role: userRole, status: userStatus }
          : u
      );
    } else {
      const newUser: AdminUser = {
        id: "u_" + Date.now(),
        name: userName,
        username: userEmail.split("@")[0],
        email: userEmail,
        role: userRole,
        status: userStatus,
        lastLogin: null,
      };
      updatedUsers.push(newUser);
    }

    localStorage.setItem("techbyhit_users", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    
    // reset form
    setIsUserFormOpen(false);
    setEditingUserId(null);
    setUserName("");
    setUserEmail("");
  };

  const startEditUser = (user: AdminUser) => {
    setEditingUserId(user.id);
    setUserName(user.name);
    setUserEmail(user.email);
    setUserRole(user.role);
    setUserStatus(user.status);
    setIsUserFormOpen(true);
  };

  const deleteUser = (id: string) => {
    if (id === currentUser.id) {
      alert("You cannot delete your own session profile.");
      return;
    }
    if (confirm("Confirm deleting this user account?")) {
      const updated = users.filter((u) => u.id !== id);
      localStorage.setItem("techbyhit_users", JSON.stringify(updated));
      setUsers(updated);
    }
  };

  // --- Project management logic ---
  const saveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName || !projClient) return;

    let updatedProj = [...projects];

    if (editingProjectId) {
      updatedProj = updatedProj.map((p) =>
        p.id === editingProjectId
          ? {
              ...p,
              name: projName,
              client: projClient,
              service: projService,
              status: projStatus,
              budget: projBudget,
              dueDate: projDueDate,
            }
          : p
      );
    } else {
      const newProj: Project = {
        id: "p_" + Date.now(),
        name: projName,
        client: projClient,
        service: projService,
        status: projStatus,
        budget: projBudget,
        dueDate: projDueDate,
      };
      updatedProj.push(newProj);
    }

    localStorage.setItem("techbyhit_projects", JSON.stringify(updatedProj));
    setProjects(updatedProj);
    
    setIsProjectFormOpen(false);
    setEditingProjectId(null);
    setProjName("");
    setProjClient("");
    setProjBudget("");
    setProjDueDate("");
  };

  const startEditProject = (proj: Project) => {
    setEditingProjectId(proj.id);
    setProjName(proj.name);
    setProjClient(proj.client);
    setProjService(proj.service);
    setProjStatus(proj.status);
    setProjBudget(proj.budget);
    setProjDueDate(proj.dueDate);
    setIsProjectFormOpen(true);
  };

  const deleteProject = (id: string) => {
    if (confirm("Delete this project log?")) {
      const updated = projects.filter((p) => p.id !== id);
      localStorage.setItem("techbyhit_projects", JSON.stringify(updated));
      setProjects(updated);
    }
  };

  const toggleMessageStatus = (id: string) => {
    const updated = messages.map((m) =>
      m.id === id ? { ...m, status: (m.status === "unread" ? "read" : "unread") as any } : m
    );
    localStorage.setItem("techbyhit_messages", JSON.stringify(updated));
    setMessages(updated);
  };

  const deleteMessage = (id: string) => {
    if (confirm("Delete this inbox submission?")) {
      const updated = messages.filter((m) => m.id !== id);
      localStorage.setItem("techbyhit_messages", JSON.stringify(updated));
      setMessages(updated);
    }
  };

  const navItems = [
    { id: "dashboard", name: "Dashboard Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "projects", name: "Projects Log", icon: <FolderKanban className="w-4 h-4" /> },
    { id: "users", name: "Team Managers", icon: <Users className="w-4 h-4" /> },
    { id: "messages", name: "Client Messages", icon: <Inbox className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-100 flex relative overflow-hidden">
      
      {/* Background Gradients & Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#C7F64F]/3 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#3B82F6]/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-64 bg-[#101726] border-r border-white/5 flex-col justify-between shrink-0 z-20 relative">
        <div className="flex flex-col">
          {/* Logo Branding */}
          <div className="p-6 border-b border-white/5 flex items-center gap-3">
            <div className="w-8 h-8 flex items-end gap-[3px] p-[3px]">
              <span className="w-[6px] h-[40%] bg-[#C7F64F] rounded-sm animate-pulse" />
              <span className="w-[6px] h-[70%] bg-[#C7F64F] rounded-sm" />
              <span className="w-[6px] h-[100%] bg-[#C7F64F] rounded-sm" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-white font-display tracking-tight">
                Techby<span className="text-white">HIT</span>
              </span>
              <span className="text-[7.5px] text-[#C7F64F] uppercase tracking-[0.2em] font-semibold leading-none mt-[2px]">
                Growth OS
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="p-4 flex flex-col gap-1.5">
            <span className="px-4 text-[9px] uppercase tracking-widest text-brand-muted-gray font-bold mb-2">Main Controls</span>
            {navItems.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 text-left ${
                    isActive
                      ? "bg-[#C7F64F]/10 text-[#C7F64F] border border-[#C7F64F]/20"
                      : "text-brand-muted-gray border border-transparent hover:text-white hover:bg-white/3"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar Footer User Card & Logout */}
        <div className="p-4 border-t border-white/5 bg-[#0A0F1C]/40 flex flex-col gap-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-[#C7F64F]/15 border border-[#C7F64F]/30 flex items-center justify-center font-bold text-[#C7F64F] font-display">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold text-white truncate">{currentUser.name}</span>
              <span className="text-[9px] text-[#3B82F6] uppercase tracking-widest font-semibold truncate mt-0.5">
                {currentUser.role.replace("_", " ")}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 hover:text-white border border-red-500/10 hover:border-red-500/25 bg-red-500/5 hover:bg-red-500/10 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Sidebar - Mobile Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black z-30 lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-64 bg-[#101726] border-r border-white/5 flex flex-col justify-between z-40 lg:hidden"
            >
              <div className="flex flex-col">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-end gap-[3px] p-[3px]">
                      <span className="w-[6px] h-[40%] bg-[#C7F64F] rounded-sm" />
                      <span className="w-[6px] h-[70%] bg-[#C7F64F] rounded-sm" />
                      <span className="w-[6px] h-[100%] bg-[#C7F64F] rounded-sm" />
                    </div>
                    <span className="text-sm font-extrabold text-white font-display">TechbyHIT</span>
                  </div>
                  <button onClick={() => setIsSidebarOpen(false)} className="text-brand-muted-gray hover:text-white">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-4 flex flex-col gap-1.5">
                  {navItems.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setIsSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 text-left ${
                          isActive
                            ? "bg-[#C7F64F]/10 text-[#C7F64F] border border-[#C7F64F]/20"
                            : "text-brand-muted-gray border border-transparent hover:text-white hover:bg-white/3"
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 border-t border-white/5 bg-[#0A0F1C]/40 flex flex-col gap-4">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-9 h-9 rounded-full bg-[#C7F64F]/15 border border-[#C7F64F]/30 flex items-center justify-center font-bold text-[#C7F64F] font-display">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-xs font-bold text-white truncate">{currentUser.name}</span>
                    <span className="text-[9px] text-[#3B82F6] uppercase tracking-widest font-semibold truncate mt-0.5">
                      {currentUser.role.replace("_", " ")}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 hover:text-white border border-red-500/10 hover:border-red-500/25 bg-red-500/5 hover:bg-red-500/10 transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out Session</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0 z-10 relative">
        
        {/* Top Header / Topbar */}
        <header className="h-16 border-b border-white/5 bg-[#101726]/40 backdrop-blur-md flex items-center justify-between px-4 sm:px-8 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-brand-muted-gray hover:text-white transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-sm font-extrabold text-white font-display uppercase tracking-wider">
                TechbyHIT Control Hub
              </h2>
              <span className="text-[9px] text-brand-muted-gray block leading-none mt-1">
                Last operational update: Just now
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            
            {/* System Status badge */}
            <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/5 border border-green-500/15 text-green-400 text-[10px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>TLS 1.3 Secure</span>
            </div>

            {/* Notification bell */}
            <div className="relative">
              <button className="p-2 text-brand-muted-gray hover:text-white transition-colors border border-white/5 rounded-xl bg-white/2 hover:bg-white/5 relative">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1.5 w-2 h-2 rounded-full bg-[#C7F64F] ring-2 ring-[#101726]" />
              </button>
            </div>

            {/* Search Mock */}
            <div className="hidden sm:flex items-center gap-2 border border-white/5 bg-[#121A2C]/80 rounded-xl px-3 py-2 text-xs text-brand-muted-gray max-w-[200px]">
              <Search className="w-3.5 h-3.5" />
              <input type="text" placeholder="Global search keys..." className="bg-transparent outline-none w-full text-white text-[11px]" disabled />
            </div>
            
          </div>
        </header>

        {/* Dynamic Inner Panel Viewport */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto no-scrollbar max-w-7xl mx-auto w-full">
          
          <AnimatePresence mode="wait">
            
            {/* VIEW: Dashboard Overview */}
            {activeTab === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-6"
              >
                {/* Hero Operations command banner */}
                <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 bg-gradient-to-tr from-[#121A2C]/60 to-[#101726]/40 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="absolute top-0 right-0 w-72 h-72 bg-[#C7F64F]/3 rounded-full blur-[100px] pointer-events-none" />
                  
                  <div className="flex flex-col gap-2 max-w-lg text-left">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-[9px] font-bold uppercase tracking-wider self-start">
                      <Activity className="w-3 h-3 animate-pulse" />
                      <span>Live Command Center</span>
                    </span>
                    <h1 className="text-xl sm:text-2xl font-extrabold font-display text-white tracking-tight leading-tight">
                      Manage Agency Growth & Client Operations
                    </h1>
                    <p className="text-brand-muted-gray text-xs sm:text-sm">
                      Track lead capture campaigns, administer project progress deadlines, and check message logs in one unified control workspace.
                    </p>
                  </div>

                  <div className="flex gap-3 shrink-0">
                    <button
                      onClick={() => setActiveTab("projects")}
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-xs font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
                    >
                      Projects Panel
                    </button>
                    <button
                      onClick={() => setActiveTab("messages")}
                      className="px-4 py-3 rounded-xl bg-[#C7F64F] hover:bg-[#D9FF72] text-xs font-bold uppercase tracking-wider text-[#0A0F1C] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Review Inbox</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* KPI/Stats Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  
                  {/* Stat Card 1: Leads */}
                  <div className="glass-panel rounded-2xl p-5 border border-white/5 bg-[#121A2C]/65 flex items-center justify-between relative overflow-hidden group hover:border-[#C7F64F]/20 transition-all duration-300">
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] text-brand-muted-gray uppercase tracking-widest font-semibold">Total Leads Inbox</span>
                      <h3 className="text-2xl font-bold text-white font-display mt-2">{messages.length}</h3>
                      <div className="flex items-center gap-1 text-[9px] text-green-400 font-semibold mt-1">
                        <span>↑ 12.4%</span>
                        <span className="text-brand-muted-gray">vs last week</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] flex items-center justify-center shrink-0">
                      <Inbox className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Stat Card 2: Active Projects */}
                  <div className="glass-panel rounded-2xl p-5 border border-white/5 bg-[#121A2C]/65 flex items-center justify-between relative overflow-hidden group hover:border-[#C7F64F]/20 transition-all duration-300">
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] text-brand-muted-gray uppercase tracking-widest font-semibold">Active Client Plans</span>
                      <h3 className="text-2xl font-bold text-white font-display mt-2">
                        {projects.filter(p => p.status === "active").length}
                      </h3>
                      <div className="flex items-center gap-1 text-[9px] text-[#3B82F6] font-semibold mt-1">
                        <span>↑ 2 units</span>
                        <span className="text-brand-muted-gray">this month</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center shrink-0">
                      <FolderKanban className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Stat Card 3: Portal Accounts */}
                  <div className="glass-panel rounded-2xl p-5 border border-white/5 bg-[#121A2C]/65 flex items-center justify-between relative overflow-hidden group hover:border-[#C7F64F]/20 transition-all duration-300">
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] text-brand-muted-gray uppercase tracking-widest font-semibold">Authorized Managers</span>
                      <h3 className="text-2xl font-bold text-white font-display mt-2">{users.length}</h3>
                      <div className="flex items-center gap-1 text-[9px] text-brand-muted-gray font-semibold mt-1">
                        <span className="text-[#C7F64F]">• Admin Roles</span>
                        <span>Full sync logging</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Stat Card 4: Retainer Revenue */}
                  <div className="glass-panel rounded-2xl p-5 border border-white/5 bg-[#121A2C]/65 flex items-center justify-between relative overflow-hidden group hover:border-[#C7F64F]/20 transition-all duration-300">
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] text-brand-muted-gray uppercase tracking-widest font-semibold">Monthly Billing Focus</span>
                      <h3 className="text-2xl font-bold text-white font-display mt-2">₹33K/mo</h3>
                      <div className="flex items-center gap-1 text-[9px] text-green-400 font-semibold mt-1">
                        <span>↑ 18.5%</span>
                        <span className="text-brand-muted-gray">average project fee</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#3B82F6] flex items-center justify-center shrink-0">
                      <DollarSign className="w-4 h-4" />
                    </div>
                  </div>

                </div>

                {/* Dashboard Main Visual Layout (Split-screen tables & listings) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left Column: Recent Messages Preview */}
                  <div className="lg:col-span-7 glass-panel rounded-2xl p-5 sm:p-6 border border-white/5 bg-[#121A2C]/50 flex flex-col gap-5 text-left">
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                      <div className="flex flex-col">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white font-display">Unread Client Submissions</h3>
                        <span className="text-[10px] text-brand-muted-gray mt-0.5">Inbox notifications queue</span>
                      </div>
                      <button
                        onClick={() => setActiveTab("messages")}
                        className="text-[10px] font-bold uppercase tracking-wider text-[#C7F64F] hover:text-[#D9FF72] transition-colors"
                      >
                        Open Inbox
                      </button>
                    </div>

                    {messages.filter(m => m.status === "unread").length === 0 ? (
                      <div className="py-12 flex flex-col items-center justify-center text-center gap-2.5">
                        <Inbox className="w-8 h-8 text-brand-muted-gray opacity-40" />
                        <p className="text-xs text-brand-muted-gray">All client inquiries are marked as read.</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        {messages.filter(m => m.status === "unread").slice(0, 3).map((msg) => (
                          <div key={msg.id} className="p-4 rounded-xl bg-[#0A0F1C]/60 border border-white/5 flex flex-col gap-2 hover:border-white/10 transition-colors">
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <span className="text-xs font-bold text-white block">{msg.name}</span>
                                <span className="text-[10px] text-brand-muted-gray">{msg.contact}</span>
                              </div>
                              <span className="text-[9px] text-[#C7F64F] font-bold uppercase px-2 py-0.5 rounded bg-[#C7F64F]/5 border border-[#C7F64F]/10 shrink-0">
                                {msg.service}
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed bg-[#121A2C]/40 p-3 rounded-lg border border-white/5 mt-1">
                              {msg.message}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Active projects preview */}
                  <div className="lg:col-span-5 glass-panel rounded-2xl p-5 sm:p-6 border border-white/5 bg-[#121A2C]/50 flex flex-col gap-5 text-left">
                    <div className="flex justify-between items-center border-b border-white/5 pb-4">
                      <div className="flex flex-col">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white font-display">Active Campaigns</h3>
                        <span className="text-[10px] text-brand-muted-gray mt-0.5">Projects running</span>
                      </div>
                      <button
                        onClick={() => setActiveTab("projects")}
                        className="text-[10px] font-bold uppercase tracking-wider text-[#C7F64F] hover:text-[#D9FF72] transition-colors"
                      >
                        All Projects
                      </button>
                    </div>

                    {projects.length === 0 ? (
                      <div className="py-12 flex flex-col items-center justify-center text-center gap-2.5">
                        <FolderKanban className="w-8 h-8 text-brand-muted-gray opacity-40" />
                        <p className="text-xs text-brand-muted-gray">No projects logged in the system.</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        {projects.slice(0, 3).map((proj) => (
                          <div key={proj.id} className="p-4 rounded-xl bg-[#0A0F1C]/60 border border-white/5 flex items-center justify-between gap-4">
                            <div className="flex flex-col min-w-0">
                              <span className="text-xs font-bold text-white truncate block">{proj.name}</span>
                              <span className="text-[10px] text-brand-muted-gray mt-1 truncate block">{proj.client} • {proj.service}</span>
                            </div>
                            <span className="text-[9px] font-bold uppercase px-2 py-0.5 rounded bg-green-500/5 text-green-400 border border-green-500/10 shrink-0 capitalize">
                              {proj.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              </motion.div>
            )}

            {/* VIEW: Projects Log */}
            {activeTab === "projects" && (
              <motion.div
                key="projects"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-6"
              >
                <div className="flex justify-between items-center">
                  <div className="text-left">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-white font-display">Projects Directory</h3>
                    <span className="text-[10px] text-brand-muted-gray mt-0.5 block">Log and track operational client marketing projects</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      setEditingProjectId(null);
                      setProjName("");
                      setProjClient("");
                      setProjBudget("");
                      setProjDueDate("");
                      setIsProjectFormOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Log</span>
                  </button>
                </div>

                {/* Create / Edit Form Modal */}
                <AnimatePresence>
                  {isProjectFormOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsProjectFormOpen(false)}
                        className="fixed inset-0 bg-black"
                      />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 bg-[#121A2C] shadow-2xl relative text-left z-10"
                      >
                        <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
                          <PlusCircle className="w-4 h-4 text-[#C7F64F]" />
                          <span>{editingProjectId ? "Modify Project Record" : "Create New Project Log"}</span>
                        </h4>
                        
                        <form onSubmit={saveProject} className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Project Title</label>
                            <input
                              type="text"
                              required
                              value={projName}
                              onChange={(e) => setProjName(e.target.value)}
                              placeholder="e.g. SEO Campaign Q3"
                              className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                            />
                          </div>
                          
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Client Name</label>
                            <input
                              type="text"
                              required
                              value={projClient}
                              onChange={(e) => setProjClient(e.target.value)}
                              placeholder="e.g. Acme Corporation"
                              className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Service Category</label>
                              <select
                                value={projService}
                                onChange={(e) => setProjService(e.target.value)}
                                className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                              >
                                <option value="SEO">SEO</option>
                                <option value="PPC Ads">PPC Ads</option>
                                <option value="Social Media">Social Media</option>
                                <option value="Web Design">Web Design</option>
                                <option value="Analytics">Analytics</option>
                              </select>
                            </div>
                            
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Project Status</label>
                              <select
                                value={projStatus}
                                onChange={(e) => setProjStatus(e.target.value)}
                                className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                              >
                                <option value="planning">Planning</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                                <option value="paused">Paused</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Monthly Retainer</label>
                              <input
                                type="text"
                                value={projBudget}
                                onChange={(e) => setProjBudget(e.target.value)}
                                placeholder="e.g. ₹15,000/mo"
                                className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                              />
                            </div>
                            
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Due / Target Date</label>
                              <input
                                type="date"
                                value={projDueDate}
                                onChange={(e) => setProjDueDate(e.target.value)}
                                className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="flex gap-3 justify-end mt-4">
                            <button
                              type="button"
                              onClick={() => setIsProjectFormOpen(false)}
                              className="px-4 py-2.5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-brand-muted-gray hover:text-white"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-5 py-2.5 bg-[#C7F64F] hover:bg-[#D9FF72] text-[#0A0F1C] rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                            >
                              Save Record
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>

                {/* Projects Table */}
                <div className="glass-panel rounded-2xl border border-white/5 bg-[#121A2C]/50 overflow-hidden text-left shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[700px]">
                      <thead>
                        <tr className="border-b border-white/5 bg-white/2 text-brand-muted-gray uppercase font-semibold tracking-wider">
                          <th className="p-4">Project Name</th>
                          <th className="p-4">Client</th>
                          <th className="p-4">Service</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Budget</th>
                          <th className="p-4">Due Date</th>
                          <th className="p-4 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {projects.map((proj) => (
                          <tr key={proj.id} className="hover:bg-white/2 transition-colors">
                            <td className="p-4 font-bold text-white flex items-center gap-2">
                              <Briefcase className="w-3.5 h-3.5 text-[#C7F64F]" />
                              <span>{proj.name}</span>
                            </td>
                            <td className="p-4 text-brand-muted-gray">{proj.client}</td>
                            <td className="p-4 text-[#3B82F6] font-semibold">{proj.service}</td>
                            <td className="p-4">
                              <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider border ${
                                proj.status === "active"
                                  ? "bg-green-500/10 text-green-400 border-green-500/20"
                                  : "bg-brand-royal-blue/15 text-[#3B82F6] border-brand-royal-blue/20"
                              }`}>
                                {proj.status}
                              </span>
                            </td>
                            <td className="p-4 text-brand-gold font-bold">{proj.budget || "—"}</td>
                            <td className="p-4 text-brand-muted-gray">{proj.dueDate || "—"}</td>
                            <td className="p-4">
                              <div className="flex gap-2 justify-center">
                                <button
                                  onClick={() => startEditProject(proj)}
                                  className="p-1.5 rounded-lg border border-white/5 text-brand-muted-gray hover:text-white hover:bg-white/5 transition-all"
                                  title="Edit"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => deleteProject(proj.id)}
                                  className="p-1.5 rounded-lg border border-white/5 text-brand-muted-gray hover:text-red-400 hover:bg-white/5 transition-all"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* VIEW: Team Managers */}
            {activeTab === "users" && (
              <motion.div
                key="users"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-6"
              >
                <div className="flex justify-between items-center">
                  <div className="text-left">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-white font-display">Staff & Managers</h3>
                    <span className="text-[10px] text-brand-muted-gray mt-0.5 block">Configure administrative credentials and permissions roles</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      setEditingUserId(null);
                      setUserName("");
                      setUserEmail("");
                      setUserRole("admin");
                      setUserStatus("active");
                      setIsUserFormOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Add Manager</span>
                  </button>
                </div>

                {/* Create/Edit User Modal */}
                <AnimatePresence>
                  {isUserFormOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsUserFormOpen(false)}
                        className="fixed inset-0 bg-black"
                      />
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 bg-[#121A2C] shadow-2xl relative text-left z-10"
                      >
                        <h4 className="text-sm font-extrabold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
                          <UserPlus className="w-4 h-4 text-[#C7F64F]" />
                          <span>{editingUserId ? "Modify Account Credentials" : "Initialize Staff Account"}</span>
                        </h4>
                        
                        <form onSubmit={saveUser} className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Full Name</label>
                            <input
                              type="text"
                              required
                              value={userName}
                              onChange={(e) => setUserName(e.target.value)}
                              placeholder="e.g. Amit Patel"
                              className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                            />
                          </div>
                          
                          <div className="flex flex-col gap-1.5">
                            <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Email Address</label>
                            <input
                              type="email"
                              required
                              value={userEmail}
                              onChange={(e) => setUserEmail(e.target.value)}
                              placeholder="e.g. amit@techbyhit.com"
                              className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Permission Role</label>
                              <select
                                value={userRole}
                                onChange={(e) => setUserRole(e.target.value)}
                                className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                              >
                                <option value="super_admin">Super Admin</option>
                                <option value="admin">Administrator</option>
                                <option value="manager">Project Manager</option>
                              </select>
                            </div>
                            
                            <div className="flex flex-col gap-1.5">
                              <label className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider">Activity Status</label>
                              <select
                                value={userStatus}
                                onChange={(e) => setUserStatus(e.target.value)}
                                className="w-full bg-[#0A0F1C] border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                              >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                              </select>
                            </div>
                          </div>

                          <div className="flex gap-3 justify-end mt-4">
                            <button
                              type="button"
                              onClick={() => setIsUserFormOpen(false)}
                              className="px-4 py-2.5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-brand-muted-gray hover:text-white"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-5 py-2.5 bg-[#C7F64F] hover:bg-[#D9FF72] text-[#0A0F1C] rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
                            >
                              Save Account
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>

                {/* Team Table */}
                <div className="glass-panel rounded-2xl border border-white/5 bg-[#121A2C]/50 overflow-hidden text-left shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs min-w-[700px]">
                      <thead>
                        <tr className="border-b border-white/5 bg-white/2 text-brand-muted-gray uppercase font-semibold tracking-wider">
                          <th className="p-4">Staff Member</th>
                          <th className="p-4">Email</th>
                          <th className="p-4">Role</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Last Login Log</th>
                          <th className="p-4 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {users.map((u) => (
                          <tr key={u.id} className="hover:bg-white/2 transition-colors">
                            <td className="p-4 font-bold text-white flex items-center gap-3.5">
                              <div className="w-7 h-7 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 flex items-center justify-center font-extrabold text-[10px] text-[#C7F64F]">
                                {u.name.charAt(0).toUpperCase()}
                              </div>
                              <span>{u.name}</span>
                            </td>
                            <td className="p-4 text-brand-muted-gray">{u.email}</td>
                            <td className="p-4 text-[#3B82F6] font-bold uppercase tracking-wider text-[10px]">{u.role.replace("_", " ")}</td>
                            <td className="p-4">
                              <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider border ${
                                u.status === "active" ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
                              }`}>
                                {u.status}
                              </span>
                            </td>
                            <td className="p-4 text-brand-muted-gray">
                              {u.lastLogin ? new Date(u.lastLogin).toLocaleString() : "Never logged"}
                            </td>
                            <td className="p-4">
                              <div className="flex gap-2 justify-center">
                                <button
                                  onClick={() => startEditUser(u)}
                                  className="p-1.5 rounded-lg border border-white/5 text-brand-muted-gray hover:text-white hover:bg-white/5 transition-all"
                                  title="Edit"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => deleteUser(u.id)}
                                  className="p-1.5 rounded-lg border border-white/5 text-brand-muted-gray hover:text-red-400 hover:bg-white/5 transition-all"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {/* VIEW: Client Inquiries Inbox */}
            {activeTab === "messages" && (
              <motion.div
                key="messages"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-6 text-left"
              >
                <div>
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-white font-display">Client Inquiries Inbox</h3>
                  <span className="text-[10px] text-brand-muted-gray mt-0.5 block">Review submissions from website contact and free growth audit forms</span>
                </div>

                {messages.length === 0 ? (
                  <div className="py-16 flex flex-col items-center justify-center text-center gap-3.5 glass-panel rounded-2xl border border-white/5 bg-[#121A2C]/50">
                    <Inbox className="w-10 h-10 text-brand-muted-gray opacity-30" />
                    <div>
                      <p className="text-xs text-white font-bold">Your mailbox is empty</p>
                      <p className="text-[10px] text-brand-muted-gray mt-1">No contact inquiries registered in localStorage.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`glass-panel rounded-2xl p-5 sm:p-6 border transition-all ${
                          msg.status === "unread" ? "border-[#C7F64F]/30 bg-[#C7F64F]/2" : "border-white/5 bg-[#121A2C]/50"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-white/5 pb-3">
                          <div>
                            <span className="text-xs font-bold text-white">{msg.name}</span>
                            <span className="text-[10px] text-brand-muted-gray block sm:inline sm:ml-2">({msg.contact})</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-brand-muted-gray">{msg.date}</span>
                            <span className="text-[10px] font-bold text-[#3B82F6] uppercase bg-[#3B82F6]/5 px-2.5 py-0.5 rounded border border-[#3B82F6]/10">
                              {msg.service}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-5 bg-[#0A0F1C]/70 p-4 rounded-xl border border-white/5 font-sans">
                          {msg.message}
                        </p>

                        <div className="flex justify-end gap-3">
                          <button
                            onClick={() => toggleMessageStatus(msg.id)}
                            className="px-3.5 py-2 border border-white/10 hover:border-white/20 rounded-xl text-[10px] font-bold uppercase tracking-wider text-brand-muted-gray hover:text-white transition-all cursor-pointer"
                          >
                            Mark as {msg.status === "unread" ? "Read" : "Unread"}
                          </button>
                          <button
                            onClick={() => deleteMessage(msg.id)}
                            className="px-3.5 py-2 border border-red-500/10 hover:border-red-500/25 bg-red-500/5 hover:bg-red-500/10 rounded-xl text-[10px] font-bold uppercase tracking-wider text-red-400 hover:text-white transition-all cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>

        </main>
      </div>
    </div>
  );
}
