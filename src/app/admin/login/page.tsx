"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  Activity,
  Terminal,
  ShieldCheck,
} from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Initialize default admin user in localStorage on client side mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedUsers = localStorage.getItem("techbyhit_users");
      if (!storedUsers) {
        const defaultUsers = [
          {
            id: "u_default_admin",
            name: "Super Admin",
            username: "admin",
            email: "admin@techbyhit.com",
            password: "TechbyHIT@2024",
            role: "super_admin",
            status: "active",
            lastLogin: null,
          },
        ];
        localStorage.setItem("techbyhit_users", JSON.stringify(defaultUsers));
      }

      // Check remember me pre-fill
      const remembered = localStorage.getItem("adminUsername");
      if (remembered) {
        setUsername(remembered);
        setRememberMe(true);
      }
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    setTimeout(() => {
      try {
        const storedUsers = localStorage.getItem("techbyhit_users");
        const users = storedUsers ? JSON.parse(storedUsers) : [];

        // Authenticate against localStorage users
        const matchedUser = users.find(
          (u: any) =>
            (u.username === username.trim() || u.email === username.trim()) &&
            u.password === password.trim()
        );

        if (matchedUser) {
          if (matchedUser.status !== "active") {
            setError("Access denied: Account status is inactive.");
            setLoading(false);
            return;
          }

          // Update last login timestamp
          matchedUser.lastLogin = new Date().toISOString();
          const updatedUsers = users.map((u: any) =>
            u.id === matchedUser.id ? matchedUser : u
          );
          localStorage.setItem("techbyhit_users", JSON.stringify(updatedUsers));

          // Handle remember me storage
          if (rememberMe) {
            localStorage.setItem("adminUsername", username);
          } else {
            localStorage.removeItem("adminUsername");
          }

          // Set session storage
          sessionStorage.setItem("adminLoggedIn", "true");
          sessionStorage.setItem("adminUser", JSON.stringify(matchedUser));

          setSuccess("Authentication success. Initializing admin workspace...");
          
          setTimeout(() => {
            router.push("/admin/dashboard");
          }, 1000);
        } else {
          setError("Invalid credentials. Please verify and try again.");
          setLoading(false);
        }
      } catch (err) {
        setError("An authentication error occurred. Please contact system support.");
        setLoading(false);
      }
    }, 600);
  };

  return (
    <main className="min-h-screen bg-[#0A0F1C] flex items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-hidden">
      
      {/* Background Gradients & Glows */}
      <div className="absolute top-[10%] left-[-5%] w-[500px] h-[500px] bg-[#3B82F6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-[#C7F64F]/4 rounded-full blur-[140px] pointer-events-none" />
      
      {/* Grid texture overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-6xl min-h-[600px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Brand Panel */}
        <div className="lg:col-span-6 flex flex-col gap-6 text-left justify-center px-2 sm:px-6">
          <Link
            href="/"
            className="self-start inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-brand-muted-gray hover:text-white transition-colors group mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to website</span>
          </Link>

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-end gap-[3px] p-[3px]">
              <span className="w-[6px] h-[40%] bg-[#C7F64F] rounded-sm" />
              <span className="w-[6px] h-[70%] bg-[#C7F64F] rounded-sm" />
              <span className="w-[6px] h-[100%] bg-[#C7F64F] rounded-sm" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white font-display">
                Techby<span className="text-white">HIT</span>
              </span>
              <span className="text-[7.5px] text-brand-muted-gray uppercase tracking-[0.2em] font-semibold leading-none mt-[2px]">
                High Impact Team
              </span>
            </div>
          </div>

          {/* Eyebrow badge */}
          <div className="self-start inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C7F64F]/10 border border-[#C7F64F]/20 text-[#C7F64F] text-[10px] font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Admin Dashboard Access</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold font-display leading-[1.15] text-white tracking-tight">
            Access the TechbyHIT <br />
            <span className="text-[#C7F64F]">Growth Command Center</span>
          </h1>

          <p className="text-brand-muted-gray text-xs sm:text-sm leading-relaxed max-w-md">
            Authorize your admin profile to manage performance campaigns, track lead flow pipelines, update case studies, and organize operational reporting modules.
          </p>

          <hr className="border-white/5 my-1" />

          {/* Portal bullet list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "Campaign Operations", desc: "Configure conversion pipelines" },
              { title: "Client Lead Manager", desc: "Route requests and inquiries" },
              { title: "Case Studies Control", desc: "Publish outcomes & metrics" },
              { title: "System Analytics Log", desc: "Monitor portal health sync" }
            ].map((item, i) => (
              <div key={i} className="flex gap-2.5 items-start">
                <div className="w-5 h-5 rounded-full bg-[#C7F64F]/5 border border-[#C7F64F]/15 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C7F64F]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-white leading-none">{item.title}</span>
                  <span className="text-[9.5px] text-brand-muted-gray mt-1 leading-none">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Security status widget */}
          <div className="glass-panel bg-[#121A2C]/30 border border-white/5 rounded-2xl p-4 mt-2 max-w-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#3B82F6]/10 flex items-center justify-center text-[#3B82F6] shrink-0">
                <Activity className="w-4 h-4 animate-pulse" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase tracking-wider text-brand-muted-gray font-semibold">Security State</span>
                <span className="text-xs text-white font-bold">TLS 1.3 Encryption Active</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full text-[9px] font-semibold text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
              <span>SECURE</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="lg:col-span-6 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-[460px] glass-panel bg-[#121A2C]/78 border border-white/5 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl relative text-left backdrop-blur-md"
          >
            {/* Absolute radial blur behind the card */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-[#3B82F6]/3 to-[#C7F64F]/3 rounded-3xl blur-[40px] pointer-events-none" />

            <div className="flex flex-col gap-5">
              <div className="text-center">
                <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-widest font-extrabold text-brand-muted-gray">
                  <Terminal className="w-3 h-3 text-[#C7F64F]" />
                  <span>Secure Portal Gateway</span>
                </span>
                <h2 className="text-xl md:text-2xl font-bold font-display text-white mt-1.5">Welcome Back</h2>
                <p className="text-brand-muted-gray text-xs mt-1">
                  Access credentials required for administrative node entry.
                </p>
              </div>

              {/* Status messages */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400 font-medium"
                  >
                    {error}
                  </motion.div>
                )}
                {success && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-3.5 rounded-xl bg-green-500/10 border border-green-500/20 text-xs text-green-400 font-medium animate-pulse"
                  >
                    {success}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="flex flex-col gap-4">
                
                {/* Username */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="username" className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#C7F64F]" />
                    <span>Username or Email</span>
                  </label>
                  <input
                    id="username"
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. administrator"
                    className="w-full bg-[#0A0F1C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-colors placeholder:text-brand-muted-gray/50"
                  />
                </div>

                {/* Password */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="password" className="text-[10px] uppercase text-brand-muted-gray font-semibold tracking-wider flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#C7F64F]" />
                    <span>Security Password</span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-[#0A0F1C]/80 border border-white/5 focus:border-[#C7F64F]/40 focus:ring-0 rounded-xl pl-4 pr-11 py-3 text-xs text-white focus:outline-none transition-colors placeholder:text-brand-muted-gray/50"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-muted-gray hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember & Forgot options */}
                <div className="flex items-center justify-between text-xs mt-1">
                  <label className="flex items-center gap-2 text-brand-muted-gray cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-white/10 bg-[#0A0F1C] text-[#C7F64F] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                    />
                    <span>Remember Identity</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setError("Contact recovery operations at operations@techbyhit.com")}
                    className="text-[#3B82F6] hover:text-white transition-colors"
                  >
                    Forgot Credentials?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 text-xs font-bold uppercase tracking-wider text-[#0A0F1C] bg-[#C7F64F] hover:bg-[#D9FF72] rounded-xl transition-all shadow-md mt-3 flex items-center justify-center gap-2 hover:scale-[1.01] duration-200 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Verifying Identity...</span>
                  ) : (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Request Portal Access</span>
                    </>
                  )}
                </button>
              </form>

              <hr className="border-white/5 my-1" />

              <span className="text-[10px] text-brand-muted-gray text-center block">
                Protected access for authorized TechbyHIT team members only. Unauthorized attempts will be logged.
              </span>
            </div>
          </motion.div>
        </div>

      </div>
    </main>
  );
}
