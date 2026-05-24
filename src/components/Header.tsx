import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lightbulb, Menu, X, Mail, Lock, User, CheckCircle2, ArrowRight } from "lucide-react";

interface HeaderProps {
  activeSection: string;
  onGeoScanClick: () => void;
}

export default function Header({ activeSection, onGeoScanClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Dual-toggle switch state: "login" or "subscribe"
  const [toggleState, setToggleState] = useState<"login" | "subscribe" | null>(null);
  const [showModal, setShowModal] = useState<"login" | "subscribe" | null>(null);

  // Form states inside modals
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);

  const [subEmail, setSubEmail] = useState("");
  const [subName, setSubName] = useState("");
  const [subPreferences, setSubPreferences] = useState<string[]>(["geo-alerts"]);
  const [subSuccess, setSubSuccess] = useState(false);

  // Determine lightbulb color based on activeSection scroll tracking
  const getBulbStyles = () => {
    switch (activeSection) {
      case "understand":
        return {
          color: "text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.85)]",
          label: "Yellow - AI Insights active"
        };
      case "collaborate":
        return {
          color: "text-orange-500 drop-shadow-[0_0_12px_rgba(249,115,22,0.85)]",
          label: "Orange - Collaboration active"
        };
      case "about":
        return {
          color: "text-indigo-500 drop-shadow-[0_0_8px_rgba(99,102,241,0.6)]",
          label: "Indigo - Brand Evolution active"
        };
      case "contact":
        return {
          color: "text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.9)]",
          label: "Green - Scan Mode ready"
        };
      default:
        // Hero / top of page
        return {
          color: "text-indigo-400 drop-shadow-[0_0_6px_rgba(129,140,248,0.4)]",
          label: "Standard - Illummedia Core"
        };
    }
  };

  const bulb = getBulbStyles();

  // Handle smooth sailing anchor click
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      // Offset for the sticky header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Switch Click Actions
  const handleToggleClick = (side: "login" | "subscribe") => {
    setToggleState(side);
    // Give brief delay for visual toggle animation, then trigger modal popup
    setTimeout(() => {
      setShowModal(side);
    }, 180);
  };

  const closeModals = () => {
    setShowModal(null);
    setToggleState(null); // reset switch pill to center/neutral
    // Reset forms
    setLoginSuccess(false);
    setSubSuccess(false);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      setLoginSuccess(true);
      setTimeout(() => {
        closeModals();
      }, 2000);
    }
  };

  const handleSubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subEmail) {
      setSubSuccess(true);
      setTimeout(() => {
        closeModals();
      }, 2000);
    }
  };

  const togglePreference = (pref: string) => {
    if (subPreferences.includes(pref)) {
      setSubPreferences(subPreferences.filter(p => p !== pref));
    } else {
      setSubPreferences([...subPreferences, pref]);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-slate-100/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Section */}
          <a 
            href="#" 
            onClick={(e) => handleAnchorClick(e, "hero")}
            className="flex items-center gap-2 group cursor-pointer select-none"
            id="logo-anchor"
          >
            <div className="relative flex items-center">
              {/* Animated LightBulb sitting above the lowercase "i" of illummedia */}
              <span className="text-2xl font-black tracking-tight text-slate-900 transition-colors duration-350">
                <span>illu</span>
                <span className="relative inline-block text-indigo-600">
                  {/* Floating, glowing lightbulb representing the dot of 'm' or 'i' */}
                  <span className="absolute -top-[19px] left-1/2 -translate-x-1/2 transition-all duration-500 ease-out">
                    <Lightbulb 
                      className={`w-5 h-5 transition-all duration-500 transform group-hover:scale-110 ${bulb.color}`} 
                      strokeWidth={2.5}
                    />
                  </span>
                  <span className="pt-[4px]">m</span>
                </span>
                <span>med</span>
                <span className="relative inline-block text-indigo-600">
                  <span className="absolute -top-[14px] left-1/2 -translate-x-1/2 transition-all duration-500 ease-out">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full group-hover:bg-amber-400"></span>
                  </span>
                  i
                </span>
                <span>a</span>
              </span>
            </div>
            
            {/* Soft indicator of current scroll mode beside logo on desktop */}
            <span className="hidden md:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-50 text-slate-400 border border-slate-100">
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                activeSection === "understand" ? "bg-amber-400" :
                activeSection === "collaborate" ? "bg-orange-500" :
                activeSection === "about" ? "bg-indigo-500" :
                activeSection === "contact" ? "bg-emerald-400" : "bg-indigo-400"
              }`} />
              AI NODE ACTIVE
            </span>
          </a>

          {/* Core Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a 
              href="#understand" 
              onClick={(e) => handleAnchorClick(e, "understand")}
              className={`text-sm font-medium transition-colors hover:text-slate-900 ${
                activeSection === "understand" ? "text-amber-600 font-semibold" : "text-slate-500"
              }`}
              id="nav-understand"
            >
              Understand (Ai)
            </a>
            <a 
              href="#collaborate" 
              onClick={(e) => handleAnchorClick(e, "collaborate")}
              className={`text-sm font-medium transition-colors hover:text-slate-900 ${
                activeSection === "collaborate" ? "text-orange-600 font-semibold" : "text-slate-500"
              }`}
              id="nav-collaborate"
            >
              Collaborate
            </a>
            <a 
              href="#about" 
              onClick={(e) => handleAnchorClick(e, "about")}
              className={`text-sm font-medium transition-colors hover:text-slate-900 ${
                activeSection === "about" ? "text-indigo-600 font-semibold" : "text-slate-500"
              }`}
              id="nav-about"
            >
              About
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleAnchorClick(e, "contact")}
              className={`text-sm font-medium transition-colors hover:text-slate-900 ${
                activeSection === "contact" ? "text-emerald-600 font-semibold" : "text-slate-500"
              }`}
              id="nav-contact"
            >
              Contact
            </a>

            {/* GEO Scan CTA Button */}
            <button 
              onClick={onGeoScanClick}
              className="px-4 py-2 text-xs font-bold tracking-wider text-white uppercase bg-slate-900 hover:bg-indigo-600 active:bg-indigo-700 rounded-lg shadow-sm border border-transparent transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              id="nav-geoscan-btn"
            >
              GEO Scan
            </button>
          </nav>

          {/* Right Side: Dual Light Switch & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            
            {/* The "Log In" & "Subscribe" Dual light switch */}
            <div className="relative flex items-center select-none" id="dual-switch-container">
              {/* Outer track styled like a premium physical light toggle switch */}
              <div className="flex items-center bg-slate-100 p-1 rounded-full border border-slate-250 w-[170px] h-[36px] relative text-[11px] font-bold">
                
                {/* Sliding selector block */}
                <div 
                  className={`absolute top-1 bottom-1 rounded-full bg-white shadow-sm transition-all duration-200 ease-out border border-slate-200/50 ${
                    toggleState === "login" 
                      ? "left-1 w-[78px]" 
                      : toggleState === "subscribe" 
                        ? "left-[87px] w-[78px]" 
                        : "left-[43px] w-[84px] opacity-20 border-dashed" // initial neutral state fallback
                  }`}
                />

                {/* Left Switch Option: Log In */}
                <button
                  onClick={() => handleToggleClick("login")}
                  className={`w-1/2 z-10 text-center transition-colors cursor-pointer ${
                    toggleState === "login" ? "text-slate-900 font-extrabold" : "text-slate-400 hover:text-slate-600"
                  }`}
                  id="switch-login"
                >
                  Log In
                </button>

                {/* Right Switch Option: Subscribe */}
                <button
                  onClick={() => handleToggleClick("subscribe")}
                  className={`w-1/2 z-10 text-center transition-colors cursor-pointer ${
                    toggleState === "subscribe" ? "text-indigo-600 font-extrabold" : "text-slate-400 hover:text-slate-600"
                  }`}
                  id="switch-subscribe"
                >
                  Subscribe
                </button>
              </div>
            </div>

            {/* Mobile Nav Menu Drawer Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 lg:hidden text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden w-full bg-white border-b border-slate-100 px-4 pt-1 pb-6 space-y-3 overflow-hidden shadow-sm"
              id="mobile-navigation"
            >
              <a 
                href="#understand" 
                onClick={(e) => handleAnchorClick(e, "understand")}
                className={`block px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 ${
                  activeSection === "understand" ? "text-amber-600 bg-amber-50/50" : "text-slate-600"
                }`}
              >
                Understand (Ai)
              </a>
              <a 
                href="#collaborate" 
                onClick={(e) => handleAnchorClick(e, "collaborate")}
                className={`block px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 ${
                  activeSection === "collaborate" ? "text-orange-600 bg-orange-50/50" : "text-slate-600"
                }`}
              >
                Collaborate
              </a>
              <a 
                href="#about" 
                onClick={(e) => handleAnchorClick(e, "about")}
                className={`block px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 ${
                  activeSection === "about" ? "text-indigo-600 bg-indigo-50/50" : "text-slate-600"
                }`}
              >
                About
              </a>
              <a 
                href="#contact" 
                onClick={(e) => handleAnchorClick(e, "contact")}
                className={`block px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 ${
                  activeSection === "contact" ? "text-emerald-600 bg-emerald-50/50" : "text-slate-600"
                }`}
              >
                Contact
              </a>
              
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGeoScanClick();
                }}
                className="w-full mt-2 py-3 bg-slate-950 hover:bg-indigo-600 text-white rounded-lg text-sm font-bold tracking-wider uppercase transition-colors"
              >
                Launch GEO Scan
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Pop-up Modals Core (AnimatePresence Overlay) */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModals}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              id="modal-backdrop"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-md bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden z-10"
              id="pop-up-box"
            >
              
              {/* Close Button */}
              <button 
                onClick={closeModals}
                className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                id="close-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>

              {/* MODAL 1: LOG IN */}
              {showModal === "login" && (
                <div className="p-6 sm:p-8" id="login-modal-content">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
                      <Lock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-extrabold text-slate-900">Agency Portal</h4>
                      <p className="text-xs text-slate-505">Access your LLM Rank Dashboards</p>
                    </div>
                  </div>

                  {loginSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-10 flex flex-col items-center justify-center text-center"
                    >
                      <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                      <h5 className="text-lg font-bold text-slate-900">Authentication Confirmed</h5>
                      <p className="text-sm text-slate-500 mt-1 max-w-[280px]">Greeting, Member! Redirecting to Illummedia Client Node...</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Email Address</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"><Mail className="w-4 h-4" /></span>
                          <input 
                            type="email" 
                            required
                            placeholder="you@yourdomain.com"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-slate-205 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-shadow bg-slate-50/50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider block">Security Key (Password)</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-405"><Lock className="w-4 h-4" /></span>
                          <input 
                            type="password" 
                            required
                            placeholder="••••••••"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-shadow bg-slate-50/50"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between py-1 text-xs text-slate-550">
                        <label className="flex items-center gap-1.5 text-slate-500 cursor-pointer">
                          <input type="checkbox" className="rounded-sm border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          Remember secure session
                        </label>
                        <a href="#" className="font-semibold text-indigo-600 hover:underline">Reset credential</a>
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-sm shadow-md transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer"
                      >
                        Secure Entry <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* MODAL 2: SUBSCRIBE */}
              {showModal === "subscribe" && (
                <div className="p-6 sm:p-8" id="subscribe-modal-content">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-orange-50 border border-orange-100 text-orange-600">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-extrabold text-slate-900">GEO Weekly Newsletter</h4>
                      <p className="text-xs text-slate-500">Subscribe for proprietary AI SEO fixes</p>
                    </div>
                  </div>

                  {subSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="py-10 flex flex-col items-center justify-center text-center"
                    >
                      <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                      <h5 className="text-lg font-bold text-slate-900">Subscription Confirmed</h5>
                      <p className="text-sm text-slate-500 mt-1 max-w-[280px]">You are in! Prepare to receive algorithm intelligence directly in your mailbox.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider block">Your Name</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"><User className="w-4 h-4" /></span>
                          <input 
                            type="text" 
                            placeholder="Alex Mercer"
                            value={subName}
                            onChange={(e) => setSubName(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-shadow bg-slate-50/50"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider block">Direct Email</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"><Mail className="w-4 h-4" /></span>
                          <input 
                            type="email" 
                            required
                            placeholder="alex@yourbrand.com"
                            value={subEmail}
                            onChange={(e) => setSubEmail(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-shadow bg-slate-50/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 mt-4">
                        <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest block">Select Intelligence Nodes</span>
                        
                        <label className="flex items-start gap-2.5 p-2 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs">
                          <input 
                            type="checkbox" 
                            checked={subPreferences.includes("geo-alerts")}
                            onChange={() => togglePreference("geo-alerts")}
                            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 mt-0.5" 
                          />
                          <div>
                            <span className="font-bold text-slate-705 block">Generative Engine Updates</span>
                            <span className="text-slate-400 text-[10px]">Instant flashes when Gemini or ChatGPT update crawl schemas.</span>
                          </div>
                        </label>

                        <label className="flex items-start gap-2.5 p-2 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer text-xs">
                          <input 
                            type="checkbox" 
                            checked={subPreferences.includes("case-studies")}
                            onChange={() => togglePreference("case-studies")}
                            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 mt-0.5" 
                          />
                          <div>
                            <span className="font-bold text-slate-705 block">LLM SEO Case Studies</span>
                            <span className="text-slate-400 text-[10px]">Real enterprise metrics achieving multi-million citation jumps.</span>
                          </div>
                        </label>
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-sm shadow-md transition-all flex items-center justify-center gap-2 mt-6 cursor-pointer"
                      >
                        Subscribe to AI SEO Digest <CheckCircle2 className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Trust Badge Footer */}
              <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[10px] font-mono text-slate-400 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                Illummedia SECURE HANDSHAKE ACTIVE
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
