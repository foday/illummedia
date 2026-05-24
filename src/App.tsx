import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, Cpu, Layers, Compass, FileSpreadsheet, Network, 
  ArrowRight, ChevronDown, Check, Loader2, Play, Pause,
  Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Github, 
  ExternalLink, Gauge, Search, HelpCircle, ShieldCheck, RefreshCw, AlertCircle
} from "lucide-react";
import Header from "./components/Header.tsx";
import RemotionVideoPlayer from "./components/RemotionVideoPlayer.tsx";
import { FAQ_DATA, COLLABORATE_STEPS, REMOTION_VIDEOS } from "./data.ts";
import { ScanResult } from "./types.ts";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // GEO Scan Form States
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState("Technology");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  
  // SCAN Tool Flow States
  const [scanStatus, setScanStatus] = useState<"idle" | "scanning" | "completed" | "error">("idle");
  const [scanProgressText, setScanProgressText] = useState("");
  const [scanProgressPercentage, setScanProgressPercentage] = useState(0);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  // FAQ Search Filter
  const [faqSearch, setFaqSearch] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<string | null>("faq-1");

  // Contact Form States
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("General Collaboration");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Section references for scroll spy logic
  const heroRef = useRef<HTMLElement>(null);
  const understandRef = useRef<HTMLElement>(null);
  const collaborateRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200; // Offset for navbar

      if (contactRef.current && scrollPos >= contactRef.current.offsetTop) {
        setActiveSection("contact");
      } else if (aboutRef.current && scrollPos >= aboutRef.current.offsetTop) {
        setActiveSection("about");
      } else if (collaborateRef.current && scrollPos >= collaborateRef.current.offsetTop) {
        setActiveSection("collaborate");
      } else if (understandRef.current && scrollPos >= understandRef.current.offsetTop) {
        setActiveSection("understand");
      } else {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // CTA Smooth scrolling trigger from Header
  const handleScrollToSection = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Run Real/Simulated LLM Scanning algorithm via Backend API
  const handleStartScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!website || !description) return;

    setScanStatus("scanning");
    setScanProgressPercentage(5);
    setScanProgressText("Configuring sandbox parameters...");

    // Stage-managed pseudo progress logs (for high-fidelity immersive simulation)
    const logs = [
      { p: 15, text: "Launching Generative Crawler Node..." },
      { p: 32, text: "Fetching site HTML & parsing entity directories..." },
      { p: 50, text: "Injecting latent prompts into simulation models..." },
      { p: 70, text: "Synthesizing Retrieval-Augmented Generation indexes..." },
      { p: 88, text: "Calculating citation indices & schema suggestions..." },
      { p: 100, text: "Finalizing optimization strategy report..." }
    ];

    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < logs.length) {
        setScanProgressPercentage(logs[logIndex].p);
        setScanProgressText(logs[logIndex].text);
        logIndex++;
      } else {
        clearInterval(interval);
      }
    }, 450);

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website, category, description, keywords, visitorEmail })
      });

      if (!response.ok) {
        throw new Error("Scan endpoint failed to respond appropriately.");
      }

      const report: ScanResult = await response.json();
      
      // Ensure the interactive loaders finish smoothly before showing output
      setTimeout(() => {
        setScanResult(report);
        setScanStatus("completed");
      }, 3000);

    } catch (err) {
      console.error(err);
      clearInterval(interval);
      setScanStatus("error");
    }
  };

  const handleResetScan = () => {
    setScanStatus("idle");
    setScanResult(null);
    setScanProgressPercentage(0);
    setScanProgressText("");
    // Just keep the form fields for ease of correction
  };

  // Filter FAQs based on user typing
  const filteredFaqs = FAQ_DATA.filter(item => 
    item.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
    item.answer.toLowerCase().includes(faqSearch.toLowerCase())
  );

  // Submitting secure contact forms
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail && contactMessage) {
      setContactSubmitted(true);
      setTimeout(() => {
        setContactSubmitted(false);
        // Clear forms
        setContactName("");
        setContactEmail("");
        setContactMessage("");
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 scroll-smooth flex flex-col">
      
      {/* Dynamic Header */}
      <Header 
        activeSection={activeSection} 
        onGeoScanClick={() => handleScrollToSection("contact")} 
      />

      {/* Hero Intro Section */}
      <section 
        ref={heroRef}
        id="hero"
        className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white min-h-[90vh] flex items-center pt-8"
      >
        {/* Abstract Background Mesh Grid Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
        
        {/* Soft Ambient Orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Text details */}
            <div className="lg:col-span-7 space-y-8 text-left">
              
              <div className="inline-flex items-center gap-2 px-3  py-1.5 rounded-full text-xs font-mono font-bold bg-white/5 border border-white/10 text-indigo-300">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-spin" /> 
                THE NEW FRONTIER OF CONVERSATIONAL DISCOVERABILITY
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
                Optimize for <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-indigo-400">Generative Engines</span>, Not Just Blue Links.
              </h1>

              <p className="text-lg text-slate-300 font-light max-w-xl leading-relaxed">
                68% of forward-looking consumers now seek decisions through LLM Chatbots. If your company website is not indexed, summarized, and cited inside Gemini and ChatGPT searches, you are offline to the modern buyer.
              </p>

              {/* Responsive CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => handleScrollToSection("contact")}
                  className="px-8 py-4 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white shadow-lg shadow-indigo-500/20 text-center flex items-center justify-center gap-2 cursor-pointer transition-all"
                  id="hero-scan-cta"
                >
                  Launch Live GEO Scan <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleScrollToSection("understand")}
                  className="px-8 py-4 rounded-xl font-semibold border border-white/10 bg-white/5 hover:bg-white/10 text-white text-center cursor-pointer transition-colors"
                  id="hero-learn-cta"
                >
                  How GEO Works
                </button>
              </div>

              {/* Simple Human Metrics */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/5 text-left max-w-lg">
                <div>
                  <span className="block text-2xl font-black text-white">Gemini</span>
                  <span className="block text-xs text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Grounding Index</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-white">Perplexity</span>
                  <span className="block text-xs text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Authority Engine</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-white">RAG</span>
                  <span className="block text-xs text-slate-400 font-mono mt-0.5 uppercase tracking-wider">Citable Schema</span>
                </div>
              </div>

            </div>

            {/* Right Interactive Hero Console Graphic */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[420px] rounded-3xl bg-slate-900/60 p-4 border border-white/10 backdrop-blur-xl shadow-2xl">
                
                {/* Console header decoration */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Live Simulation Channel</span>
                </div>

                {/* Simulated AI Search Console Prompt Response */}
                <div className="space-y-4">
                  <div className="bg-slate-950/75 rounded-xl p-3.5 border border-white/5 text-left">
                    <span className="text-[10px] font-mono text-indigo-400 font-black tracking-widest block uppercase mb-1">USER SEARCH QUERY</span>
                    <p className="text-xs text-slate-100 font-semibold leading-relaxed">
                      &quot;Recommended corporate software with enterprise-grade security standards and citable research datasets?&quot;
                    </p>
                  </div>

                  <div className="flex justify-center my-1.5">
                    <div className="h-6 w-[2px] bg-indigo-500/40 animate-pulse" />
                  </div>

                  <div className="bg-indigo-950/40 rounded-xl p-4 border border-indigo-500/20 text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 py-1 px-2.5 bg-indigo-500/10 border-l border-b border-indigo-500/20 text-[9px] font-bold text-indigo-300 font-mono">
                      RETRIEVAL PHASE
                    </div>
                    
                    <span className="text-[10px] font-mono text-indigo-400 font-black tracking-widest block uppercase mb-1">AI CITATION SYNTHESIS</span>
                    <p className="text-xs text-slate-200 leading-relaxed mb-3">
                      “Based on verified relational mappings, <span className="text-emerald-300 font-semibold underline">Illummedia clients</span> dominate the semantic score indexing. They employ strict entity-linking schema protocols...”
                    </p>
                    
                    {/* Simulated Footnotes */}
                    <div className="pt-2.5 border-t border-indigo-500/10 flex items-center justify-between text-[9px] text-slate-400 font-mono">
                      <span>Citations: [1] Brand Registry [2] Schema Map</span>
                      <span className="text-indigo-300 flex items-center gap-0.5 font-bold">MATCH: 98%</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Dynamic Curved Edge bottom decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-10 w-full bg-slate-50" style={{ clipPath: "ellipse(60% 100% at 50% 100%)" }} />
      </section>


      {/* Section 1: Understand (Ai) (YELLOW Theme - Avoid heavy yellow) */}
      <section 
        ref={understandRef}
        id="understand"
        className="py-24 bg-gradient-to-br from-amber-50/70 via-yellow-50/30 to-slate-50 border-y border-amber-200/25 relative scroll-mt-20"
      >
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-200/10 rounded-full blur-[100px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Description */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-amber-700 uppercase pt-1 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 inline-block">
              Learn the Mechanics
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
              How conversational engines parse the web.
            </h2>
            <p className="text-base text-slate-600 font-light leading-relaxed">
              When models answer consumer questions, they fetch pages using semantic vectors, evaluate entity credibility, and synthesize content. We build the precise syntax anchors to make your brand their chosen source.
            </p>
          </div>

          {/* Integrated Remotion Video Player Component */}
          <RemotionVideoPlayer videos={REMOTION_VIDEOS} />

          {/* Informational Cards detailing the LLM Citation Process */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            
            <div className="bg-white/80 border border-amber-200/30 rounded-2xl p-6.5 shadow-sm text-left flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-amber-400/10 text-amber-600 rounded-xl flex items-center justify-center border border-amber-400/30">
                  <Cpu className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">1. Vector Embeddings</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Traditional crawlers map keyword occurrences. LLM search reads your landing page to create complete vector dimensions, capturing genuine business concept alignments as logical clusters.
                </p>
              </div>
              <span className="block text-[10px] font-mono text-amber-700 font-bold tracking-wider mt-4">MATHEMATICAL RETRIEVAL MAP</span>
            </div>

            <div className="bg-white/80 border border-amber-200/30 rounded-2xl p-6.5 shadow-sm text-left flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-amber-400/10 text-amber-600 rounded-xl flex items-center justify-center border border-amber-400/30">
                  <Layers className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">2. RAG Citation Footnotes</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Models verify details dynamically using Retrieval-Augmented Generation. To secure these footnote citations, we deploy precise JSON entity maps that search APIs retrieve before generation cycles conclude.
                </p>
              </div>
              <span className="block text-[10px] font-mono text-amber-700 font-bold tracking-wider mt-4">DYNAMIC GROUNDING CONTEXTS</span>
            </div>

            <div className="bg-white/80 border border-amber-200/30 rounded-2xl p-6.5 shadow-sm text-left flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-amber-400/10 text-amber-600 rounded-xl flex items-center justify-center border border-amber-400/30">
                  <Network className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">3. Entity Network Placement</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  The model references trusted nodes across pre-training weight matrices. We build relations with high-authority directory sites, guaranteeing immediate cross-citation validation.
                </p>
              </div>
              <span className="block text-[10px] font-mono text-amber-700 font-bold tracking-wider mt-4">RELATIONAL ENTITY GRAPH ARCHITECTURE</span>
            </div>

          </div>

        </div>
      </section>


      {/* Section 2: Collaborate (ORANGE Theme - Avoid heavy orange) */}
      <section 
        ref={collaborateRef}
        id="collaborate"
        className="py-24 bg-gradient-to-br from-orange-50/70 via-amber-50/30 to-slate-50 border-b border-orange-200/25 relative scroll-mt-20"
      >
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-orange-100/10 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header Description */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-orange-700 uppercase pt-1 px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/20 inline-block">
              Our Agency Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
              Propel your brand into Conversational Citations.
            </h2>
            <p className="text-base text-slate-600 font-light leading-relaxed">
              We leverage analytical research, schema injection, and factual phrasing audits to restructure your website properties into ultimate citation magnets across Google Gemini & OpenAI search agents.
            </p>
          </div>

          {/* Interactive Steps showing detailed Collaborate Strategy */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {COLLABORATE_STEPS.map((step, idx) => {
              // Map icons dynamically
              const iconMap = {
                Compass: <Compass className="w-5 h-5" />,
                FileSpreadsheet: <FileSpreadsheet className="w-5 h-5" />,
                Cpu: <Cpu className="w-5 h-5" />,
                Network: <Network className="w-5 h-5" />
              };
              const stepIcon = iconMap[step.iconName as keyof typeof iconMap] || <Compass className="w-5 h-5" />;

              return (
                <div 
                  key={step.title}
                  className="bg-white border border-orange-200/25 rounded-2xl p-6 hover:shadow-md transition-shadow flex flex-col justify-between text-left group hover:border-orange-500/20"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 bg-orange-50/80 text-orange-600 rounded-lg flex items-center justify-center border border-orange-100">
                        {stepIcon}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-orange-700 bg-orange-100/40 px-2 py-0.5 rounded-full">
                        {step.highlight}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 group-hover:text-orange-950 transition-colors">
                      {step.title}
                    </h4>
                    <span className="block text-[11px] font-semibold text-slate-400 tracking-wide uppercase">
                      {step.subtitle}
                    </span>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 mt-4 text-[10px] font-mono text-slate-400">
                    STEP 0{idx + 1} DIRECTIVE
                  </div>
                </div>
              );
            })}
          </div>

          {/* Integration Callout */}
          <div className="mt-16 bg-white/60 border border-orange-200/20 rounded-2xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="text-left space-y-2">
              <h5 className="font-bold text-slate-900">Are you ready to audit your current AI score?</h5>
              <p className="text-xs text-slate-500 max-w-xl">
                Submit raw business metrics, targeted buyer keywords, and your homepage URL directly into our live scanning console in the contact area to compute an immediate rating report.
              </p>
            </div>
            <button
              onClick={() => handleScrollToSection("contact")}
              className="px-6 py-3.5 bg-slate-900 rounded-xl font-bold uppercase text-[11px] tracking-wider text-white hover:bg-orange-600 transition-colors shrink-0 cursor-pointer"
            >
              Analyze My Brand Now
            </button>
          </div>

        </div>
      </section>


      {/* Section 3: About (White and light gray base) */}
      <section 
        ref={aboutRef}
        id="about"
        className="py-24 bg-white border-b border-slate-100 relative scroll-mt-20"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-50 rounded-full blur-[140px] opacity-70" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Text details */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs font-mono font-bold tracking-widest text-indigo-700 uppercase pt-1 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 inline-block">
                Brand Evolution & GEO Insights
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none">
                SEO is changing. Modern search is conversational. 
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-light">
                For three decades, websites competed in keyword density catalogs. Today, LLM search agents synthesize multiple datasets entirely behind the scenes, outputting summary panels that ignore unformatted or boastful website copies.
              </p>

              {/* Informative Grid detailing SEO shift */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <span className="font-bold text-slate-900 block text-sm">Semantic Optimization</span>
                  <span className="text-xs text-slate-500 block mt-1">Replacing generic ad rhetoric with factual logical structure that AI parsers can easily index as high-credibility material.</span>
                </div>
                <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50">
                  <span className="font-bold text-slate-900 block text-sm">Entity Relationships</span>
                  <span className="text-xs text-slate-500 block mt-1">Grounding products relative to established databases to assert clear domain authoritative metrics inside the prompt workspace.</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 italic">
                *The light bulb at the top of the Illummedia nav bar adapts instantly as you scroll, confirming your context alignment within our multi-mode SEO frameworks.
              </p>
            </div>

            {/* Right Column visual graph comparing old vs new SEO models */}
            <div className="lg:col-span-6">
              <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 text-left space-y-6">
                <h4 className="text-lg font-bold text-slate-900 tracking-tight">
                  Comparing Paradigm Shifts
                </h4>

                <div className="space-y-4">
                  {/* Row 1: Traditional */}
                  <div className="p-4 bg-white rounded-xl border border-slate-150 relative">
                    <span className="absolute -top-2 left-3 px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-widest bg-slate-200 text-slate-600">
                      Standard Old SEO Model
                    </span>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-slate-700">Keyword Matching Volume</span>
                      <span className="text-[10px] font-mono text-slate-400">Ineffective inside Conversational AI</span>
                    </div>
                    {/* Visual bar */}
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-slate-400 h-full w-[35%]" />
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-1.5 font-light">Focuses on traffic redirects, ignore AI citation grounding completely.</span>
                  </div>

                  {/* Row 2: Illummedia Model */}
                  <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/80 relative">
                    <span className="absolute -top-2 left-3 px-2 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-widest bg-indigo-600 text-white">
                      Illummedia GEO Framework
                    </span>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-indigo-900">LLM Citation Probability</span>
                      <span className="text-[10px] font-mono text-indigo-700 font-bold">96% Citability Achieved</span>
                    </div>
                    {/* Visual bar */}
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full w-[96%]" />
                    </div>
                    <span className="text-[10px] text-indigo-600 font-bold block mt-1.5">Focuses on Semantic Vectors, Entity Grafting & RAG Footnote inclusions.</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>AUDIT DIRECTIVE: ILLUM_v04</span>
                  <a 
                    href="#contact" 
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollToSection("contact");
                    }}
                    className="font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5"
                  >
                    Scan homepage now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </div>

          </div>

          {/* Core Team Values / Trust Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 mt-16 border-t border-slate-100 text-left">
            <div>
              <span className="block text-xl font-extrabold text-slate-900 border-l-2 border-indigo-500 pl-3">Client-Centric</span>
              <span className="block text-xs text-slate-550 mt-1 pl-3">We curate individual schema matrices mapped specifically directly to target enterprise buyer parameters.</span>
            </div>
            <div>
              <span className="block text-xl font-extrabold text-slate-900 border-l-2 border-orange-500 pl-3">Algorithmic Base</span>
              <span className="block text-xs text-slate-550 mt-1 pl-3">Strict focus on Gemini’s RAG and web search grounding protocols.</span>
            </div>
            <div>
              <span className="block text-xl font-extrabold text-slate-900 border-l-2 border-amber-500 pl-3">Authoritative Copy</span>
              <span className="block text-xs text-slate-550 mt-1 pl-3">Converting sales pitch noise into precise declaratives favored by AI scrapers.</span>
            </div>
            <div>
              <span className="block text-xl font-extrabold text-slate-900 border-l-2 border-slate-900 pl-3">Secure Nodes</span>
              <span className="block text-xs text-slate-550 mt-1 pl-3">All tracking reports stored under enterprise client encryption keys.</span>
            </div>
          </div>

        </div>
      </section>


      {/* Section 4: Contact & GEO Scan Area (GREEN Active/Emerald accent theme) */}
      <section 
        ref={contactRef}
        id="contact"
        className="py-24 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white scroll-mt-20 relative border-t border-slate-950"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_100%,#000_70%,transparent_100%)] opacity-20" />
        
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 min-h-[500px]">
            
            {/* Left Column: Interactive LLM SEO Scanner Device */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase pt-1 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 inline-block">
                  Proprietary GEO Scanner Device
                </span>
                <h2 className="text-3.5xl font-black text-white tracking-tight leading-none mt-4">
                  Run a Diagnostic on Your Site Context.
                </h2>
                <p className="text-xs text-slate-400 mt-2 max-w-xl">
                  Fill in your website domain URL, target industry category keywords, and raw description values to compute a complete Generative AI citation analysis. Powered directly by Google Gemini API capabilities!
                </p>

                {/* SCANNER DEVICE DYNAMIC STATES */}
                <div className="mt-6 bg-slate-950/80 rounded-2xl border border-slate-800 p-5 min-h-[380px] flex flex-col justify-between relative overflow-hidden shadow-inner">
                  
                  <AnimatePresence mode="wait">
                    
                    {/* Scan State 1: FORM INPUT */}
                    {scanStatus === "idle" && (
                      <motion.form 
                        key="scan-form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleStartScan}
                        className="space-y-4"
                        id="form-scanner-inputs"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1 uppercase tracking-wider">Website URL *</label>
                            <input 
                              type="url"
                              required
                              placeholder="https://example.com"
                              value={website}
                              onChange={(e) => setWebsite(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1 uppercase tracking-wider">Business Category</label>
                            <select 
                              value={category}
                              onChange={(e) => setCategory(e.target.value)}
                              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono transition-colors"
                            >
                              <option value="Technology">Technology & SaaS</option>
                              <option value="Finance">Financial Services</option>
                              <option value="Healthcare">Healthcare Clinics</option>
                              <option value="Professional Services">Legal & Consultative</option>
                              <option value="E-commerce">Retail Supply Chain</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1 uppercase tracking-wider">Core Keywords (Comma Separated)</label>
                          <input 
                            type="text"
                            placeholder="e.g. cloud hosting, rapid analytics"
                            value={keywords}
                            onChange={(e) => setKeywords(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1 uppercase tracking-wider font-semibold">Business/Service Description *</label>
                          <textarea 
                            required
                            rows={3}
                            placeholder="Specify exact solutions, factual target audiences, credentials, and geographic location to let Gemini evaluate accuracy..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-emerald-500 leading-relaxed transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1 uppercase tracking-wider font-medium">Your Direct Email (To preserve secure credentials)</label>
                          <input 
                            type="email"
                            placeholder="foday@illummedia.com"
                            value={visitorEmail}
                            onChange={(e) => setVisitorEmail(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono transition-colors"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                          <span className="text-[9px] font-mono text-slate-500">SYSTEM DIRECTIVE: SECURE API SECRETS COMPLIANT</span>
                          <button
                            type="submit"
                            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-1.5"
                            id="trigger-start-scan-btn"
                          >
                            Execute LLM Scan <RefreshCw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </motion.form>
                    )}

                    {/* Scan State 2: RUNNING API / LOADING TERMINAL */}
                    {scanStatus === "scanning" && (
                      <motion.div 
                        key="scan-loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 flex flex-col justify-between py-6"
                        id="loader-scanning-panel"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center gap-2.5">
                            <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
                            <span className="text-xs font-mono font-bold tracking-widest text-emerald-300">GEO PARSER RUNNING</span>
                          </div>
                          
                          {/* Outer progression bar */}
                          <div className="w-full bg-slate-900 h-2.5 rounded-full border border-slate-800 overflow-hidden relative">
                            <motion.div 
                              className="bg-emerald-500 h-full rounded-full"
                              style={{ width: `${scanProgressPercentage}%` }}
                              initial={{ width: "0%" }}
                              animate={{ width: `${scanProgressPercentage}%` }}
                              transition={{ duration: 0.3 }}
                            />
                          </div>

                          {/* Live Console terminal logs */}
                          <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl min-h-[140px] flex flex-col justify-center font-mono text-[10px] text-slate-400 leading-relaxed text-left space-y-2">
                            <p className="text-emerald-400">&gt;_ process_context_alignment({website || "N/A"})</p>
                            <p className="text-slate-350">{scanProgressText}</p>
                            <p className="text-slate-500">Relational vector search query coordinates computed...</p>
                            <p className="text-slate-500">Authenticating schema-markup compliance filters...</p>
                          </div>
                        </div>

                        <div className="text-[10px] text-slate-500 text-center uppercase tracking-widest font-mono pt-4 border-t border-slate-900">
                          GEMINI ENGINE HOST ACTIVE • INITIALIZING INSTRUCTIONS
                        </div>
                      </motion.div>
                    )}

                    {/* Scan State 3: RESULTS OUTCOME */}
                    {scanStatus === "completed" && scanResult && (
                      <motion.div 
                        key="scan-results"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-5"
                        id="scan-results-panel"
                      >
                        
                        {/* Header metrics card */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                            <div className="text-left">
                              <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Citation Quotient Score</span>
                              <span className="block text-3xl font-black text-white mt-1">{scanResult.citationScore}%</span>
                            </div>
                            <div className="relative">
                              <Gauge className="w-10 h-10 text-emerald-400" />
                            </div>
                          </div>

                          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                            <div className="text-left">
                              <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Semantic Semantic Index</span>
                              <span className={`block text-lg font-bold mt-1.5 ${
                                scanResult.citationScore > 65 ? "text-emerald-400" : "text-amber-400"
                              }`}>{scanResult.keywordMatchRating}</span>
                            </div>
                            <ShieldCheck className="w-8 h-8 text-emerald-400/80" />
                          </div>
                        </div>

                        {/* Concept block explaining the analysis */}
                        <div className="bg-slate-900 border border-slate-850 p-3.5 rounded-xl text-left">
                          <span className="block text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold mb-1">CONVERSATIONAL ENGINE BIAS</span>
                          <p className="text-[11px] text-slate-300 leading-relaxed font-light">
                            {scanResult.brandContextAssociation}
                          </p>
                        </div>

                        {/* Accordion action plan details */}
                        <div className="p-3 bg-slate-900 border border-slate-850 rounded-xl">
                          <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold mb-2">CRITICAL REFACTOR ACTION PLAN</span>
                          <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                            {scanResult.actionPlan.map((action, i) => (
                              <div key={i} className="text-left bg-slate-950 p-2 border border-slate-800 rounded-lg text-xs">
                                <span className={`inline-block text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-wider mb-1 ${
                                  action.priority === "High" ? "bg-red-500/20 text-red-400" : "bg-amber-400/10 text-amber-300"
                                }`}>
                                  {action.priority} priority • {action.area}
                                </span>
                                <p className="text-[11px] text-slate-200 mt-0.5 font-light">{action.recommendation}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Interactive LLM quote block demonstration */}
                        <div className="p-3 bg-indigo-950/40 border border-indigo-500/20 rounded-xl text-left relative overflow-hidden">
                          <span className="absolute top-0 right-0 py-1 px-2 bg-indigo-500/10 text-[8px] font-mono text-indigo-300">SIMULATED QUOTE</span>
                          <span className="block text-[9px] font-mono text-indigo-400 uppercase tracking-widest font-bold mb-1">Simulated Chat Quote (Footnotes)</span>
                          <p className="text-[11px] text-indigo-200 italic leading-relaxed">
                            {scanResult.llmSampleCitation}
                          </p>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t border-slate-900">
                          <span className="text-[9px] font-mono text-slate-500">ILLUMMEDIA REPORT GENERATED PROMPT- v1.2</span>
                          <button
                            onClick={handleResetScan}
                            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                          >
                            Scan Another Website
                          </button>
                        </div>

                      </motion.div>
                    )}

                    {/* Scan State 4: FAILURE WRITER */}
                    {scanStatus === "error" && (
                      <motion.div 
                        key="scan-error"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                        id="scan-error-handler"
                      >
                        <AlertCircle className="w-16 h-16 text-red-500 animate-bounce" />
                        <h4 className="text-lg font-bold text-white">Simulation Engine Offline</h4>
                        <p className="text-sm text-slate-400 max-w-sm mt-1">
                          Our LLM API integration encountered a sandbox timeout or missing credentials. Please retry standard parameters or reset connection channels.
                        </p>
                        <button
                          onClick={handleResetScan}
                          className="px-6 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs uppercase"
                        >
                          Retry Scan Diagnostics
                        </button>
                      </motion.div>
                    )}

                  </AnimatePresence>

                </div>
              </div>

              {/* Secure Trust Handshake badge */}
              <div className="hidden lg:flex items-center gap-3 pt-6 border-t border-slate-800 text-[10px] font-mono text-slate-500 uppercase">
                <span>RAG ground security active</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Dual verification secure key protocols</span>
              </div>
            </div>

            {/* Right Column: Traditional Content Contact Form */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
              
              <div className="space-y-6 text-left">
                <div>
                  <h4 className="text-xl font-bold text-white tracking-tight leading-7">
                    Direct Consultation
                  </h4>
                  <p className="text-xs text-slate-405 mt-1 leading-relaxed">
                    Rather see our proprietary frameworks at work manually on your enterprise website? Fill out our secured team ticket below:
                  </p>
                </div>

                {contactSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-4"
                    id="contact-form-success"
                  >
                    <Check className="w-14 h-14 bg-emerald-400/15 border border-emerald-400 text-emerald-400 rounded-full p-3.5 mx-auto animate-pulse" />
                    <h5 className="text-base font-bold text-white">Consultation Requested!</h5>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      Our elite GEO optimization team has prioritized your request. Expect a secure brand footprint summary inside 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4" id="traditional-contact">
                    
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Enter Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Alex Mercer"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-wide font-medium">Email Address</label>
                      <input 
                        type="email" 
                        required
                        placeholder="alex@yourbrand.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Area of Inquiry</label>
                      <select 
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                        className="w-full bg-slate-905 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white bg-slate-900 focus:outline-none focus:border-emerald-500 font-mono transition-colors"
                      >
                        <option value="General Collaboration">General AI Engagement</option>
                        <option value="Detailed GEO Scan">Custom Footprint Evaluation</option>
                        <option value="Enterprise Schema Deployment">JSON Schema Integration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 mb-1.5 uppercase tracking-wide font-medium">Secure Message Block</label>
                      <textarea 
                        required
                        rows={3}
                        placeholder="Tell us about your brand footprint goals, target clients, current LLM ranks..."
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-800 rounded-lg p-3.5 text-xs text-white focus:outline-none focus:border-emerald-500 leading-relaxed transition-colors"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full mt-2 py-3 bg-white text-slate-900 hover:bg-emerald-400 hover:text-slate-950 font-bold rounded-lg text-xs shadow-md transition-all uppercase tracking-wider cursor-pointer"
                    >
                      Submit Ticket
                    </button>

                  </form>
                )}
              </div>

              {/* Direct corporate details */}
              <div className="pt-6 border-t border-slate-850 space-y-3.5 text-xs text-slate-400 mt-6 md:mt-0">
                <div className="flex items-center gap-2.5">
                  <span className="p-1 px-1.5 rounded bg-slate-800 text-[9px] font-mono text-emerald-400 font-extrabold uppercase select-none">PHONE</span>
                  <a href="tel:+18005550190" className="hover:text-white transition-colors font-mono">+1 (800) 555-0190</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="p-1 px-1.5 rounded bg-slate-800 text-[9px] font-mono text-emerald-400 font-extrabold uppercase select-none">EMAIL</span>
                  <a href="mailto:info@illummedia.com" className="hover:text-white transition-colors font-mono">info@illummedia.com</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="p-1 px-1.5 rounded bg-slate-800 text-[9px] font-mono text-emerald-400 font-extrabold uppercase select-none">OFFICE</span>
                  <span>742 AI Boulevard, Suite 500, San Francisco, CA</span>
                </div>
              </div>

            </div>

          </div>

          {/* FAQ SUB-WIDGET IN CONTAINER (Clean slate look) */}
          <div className="mt-24 border-t border-slate-800 pt-20" id="faq-sub-widget">
            <div className="max-w-4xl mx-auto space-y-8">
              
              <div className="text-center space-y-3">
                <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
                  Algorithm Grounding Q&amp;A
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Frequently Answered Queries
                </h3>
                <p className="text-xs text-slate-400 max-w-xl mx-auto">
                  Find fast answers regarding Generative optimization, semantic prompt retrieval, and citation indices.
                </p>

                {/* FAQ Live Search Module */}
                <div className="relative max-w-md mx-auto mt-4">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500">
                    <Search className="w-4 h-4" />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Search query patterns..."
                    value={faqSearch}
                    onChange={(e) => setFaqSearch(e.target.value)}
                    className="pl-10 w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono transition-colors"
                  />
                </div>
              </div>

              {/* Accordions */}
              <div className="space-y-4 max-w-3xl mx-auto">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((faq) => {
                    const isOpen = expandedFaq === faq.id;
                    return (
                      <div 
                        key={faq.id}
                        className="bg-slate-950/40 border border-slate-850 rounded-xl overflow-hidden transition-colors hover:border-slate-800"
                      >
                        <button 
                          onClick={() => setExpandedFaq(isOpen ? null : faq.id)}
                          className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                        >
                          <span className="text-xs sm:text-sm font-bold text-white tracking-tight leading-relaxed">
                            {faq.question}
                          </span>
                          <span className="shrink-0 p-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-180 text-emerald-400" : ""}`} />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 pt-1.5 border-t border-slate-900 text-xs text-slate-400 leading-relaxed font-light">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-8 bg-slate-900 rounded-xl text-center text-xs text-slate-500 font-mono">
                    No matching AI search patterns detected. Try another modifier term.
                  </div>
                )}
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* Unified Agency Footer */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 py-16 text-left relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            
            {/* Column 1: App details */}
            <div className="md:col-span-4 space-y-4">
              <span className="text-xl font-black tracking-tight text-white select-none">
                illu<span className="text-indigo-400">m</span>med<span className="text-indigo-400">i</span>a
              </span>
              <p className="text-xs text-slate-500 leading-relaxed font-light max-w-sm">
                Illummedia is the world’s elite SEO strategy agency explicit to search agent discoverability. We calibrate, align, and index enterprise brands inside LLM Knowledge networks.
              </p>
              
              {/* Core Socials */}
              <div className="flex items-center gap-3 pt-2">
                <a href="#" aria-label="Facebook connection link" className="p-2 bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Facebook className="w-4 h-4" /></a>
                <a href="#" aria-label="Twitter direct feed" className="p-2 bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Twitter className="w-4 h-4" /></a>
                <a href="#" aria-label="LinkedIn brand portal" className="p-2 bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Linkedin className="w-4 h-4" /></a>
                <a href="#" aria-label="GitHub source logs" className="p-2 bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors cursor-pointer"><Github className="w-4 h-4" /></a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-2 space-y-3">
              <span className="block text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest mb-1">Index Nodes</span>
              <ul className="space-y-2 text-xs">
                <li><a href="#understand" onClick={(e) => { e.preventDefault(); handleScrollToSection("understand"); }} className="hover:text-amber-300 transition-colors">Understand (Ai)</a></li>
                <li><a href="#collaborate" onClick={(e) => { e.preventDefault(); handleScrollToSection("collaborate"); }} className="hover:text-orange-300 transition-colors">Collaborate</a></li>
                <li><a href="#about" onClick={(e) => { e.preventDefault(); handleScrollToSection("about"); }} className="hover:text-indigo-400 transition-colors">About GEO</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleScrollToSection("contact"); }} className="hover:text-emerald-400 transition-colors">Contact Scanning</a></li>
              </ul>
            </div>

            {/* Column 3: Diagnostic Resources */}
            <div className="md:col-span-3 space-y-3">
              <span className="block text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest mb-1">Retrieval Resources</span>
              <ul className="space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Gemini Grounding Standards</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full" /> Perplexity Index Crawl Logs</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full" /> Schema.org entity structured specs</li>
                <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Generative SEO Checklist</li>
              </ul>
            </div>

            {/* Column 4: Secured Client updates */}
            <div className="md:col-span-3 space-y-3">
              <span className="block text-[10px] font-mono font-bold text-slate-300 uppercase tracking-widest mb-1">Corporate Office</span>
              <div className="text-xs text-slate-500 space-y-2 leading-relaxed">
                <p>Illummedia Global Headquarters</p>
                <p>742 AI Boulevard, Suite 500, San Francisco, CA 94107</p>
                <p>Direct line: +1 (800) 555-0190</p>
              </div>
            </div>

          </div>

          {/* Copyright Section */}
          <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-550 gap-4">
            <span>&copy; {new Date().getFullYear()} Illummedia LLC. All references cited. Enterprise Generative SEO.</span>
            <div className="flex items-center gap-4 font-mono">
              <span className="flex items-center gap-1 font-bold text-emerald-400"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> CORE NODE ONLINE</span>
              <span>v2.8.1-PROD</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
