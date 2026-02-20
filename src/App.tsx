/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Play, 
  ArrowRight, 
  Edit3, 
  Cpu, 
  Clapperboard, 
  UserRound, 
  Video, 
  Mic2, 
  Star, 
  CheckCircle2, 
  ChevronRight,
  Film,
  Globe,
  Mail,
  Share2
} from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-background-dark">
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-nav border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary">
            <Film className="w-8 h-8 font-bold" />
            <span className="text-2xl font-bold tracking-tight text-slate-100">VidioLab</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a className="text-sm font-medium text-slate-400 hover:text-primary transition-colors" href="#features">Features</a>
            <a className="text-sm font-medium text-slate-400 hover:text-primary transition-colors" href="#how-it-works">How it Works</a>
            <a className="text-sm font-medium text-slate-400 hover:text-primary transition-colors" href="#testimonials">Testimonials</a>
            <a className="text-sm font-medium text-slate-400 hover:text-primary transition-colors" href="#pricing">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-bold text-slate-100 hover:text-primary transition-colors px-4 py-2">Sign In</button>
            <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-primary/20">
              Start Creating
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden hero-gradient">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
          </div>
          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen AI Video
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-8 text-slate-100"
            >
              Transform Ideas into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Cinematic Reality</span> with AI
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
            >
              Create high-quality cinematic videos in seconds with our advanced AI generation and editing suite. No camera crew required.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="w-full sm:w-auto px-10 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/30 flex items-center justify-center gap-2">
                Start Creating for Free <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
                Watch Demo
              </button>
            </motion.div>

            {/* Hero Image/Video Preview */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-20 relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative rounded-2xl border border-white/10 overflow-hidden bg-background-dark/80 aspect-video flex items-center justify-center">
                <img 
                  className="w-full h-full object-cover opacity-60" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm2EKVhPagjsuld2y_id9FsWLhcHxX8ObJR4fqv-GeTCnnPxY4Gs0YrZz0ijQo3A0E5PV9M-gVn59JaF7FMq-9MAAedThQ_2msjLPUMLadxvi3pKT8vVzmOwnrmu8-rlJrp6mhIwz-jUk9GQztKEdUomnB-5gh32UDXcjIRak6PSgPfspcRkxmh3Lxoj3d_sifAmelYQtlKihnMPzJ1h3SoTx0wVGVBbKw-QhJDO308tOV-pSoV2RhmIhByhJmj-jI9sLQvPImXRDN" 
                  alt="Abstract futuristic purple 3D rendered waves"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 fill-current" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24" id="how-it-works">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4 tracking-tight">How It Works</h2>
              <p className="text-slate-400 max-w-xl mx-auto">Three simple steps to go from a blank page to a stunning cinematic masterpiece.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {[
                { icon: <Edit3 />, title: "Input", desc: "Paste your script or enter a descriptive prompt. Our AI understands context and emotion." },
                { icon: <Cpu />, title: "Process", desc: "Our advanced neural engines synthesize high-fidelity visuals, motion, and spatial audio." },
                { icon: <Clapperboard />, title: "Result", desc: "Export your 4K cinematic masterpiece instantly. Ready for social media or professional use." }
              ].map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center text-center p-8 rounded-2xl bg-primary/5 border border-white/5 transition-all hover:bg-primary/10"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-6">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3">{step.title}</h3>
                  <p className="text-slate-400">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-white/[0.02] border-y border-white/5" id="features">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold text-slate-100 mb-4 tracking-tight">Powerful Features</h2>
                <p className="text-slate-400 text-lg">Professional-grade video content tools powered by cutting-edge artificial intelligence.</p>
              </div>
              <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                View all features <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <UserRound />, title: "AI Avatars", desc: "Choose from 100+ photorealistic digital spokespeople with natural movements and micro-expressions." },
                { icon: <Video />, title: "Text-to-Video", desc: "Describe any scene, lighting, or camera movement and watch our AI generate it in stunning detail." },
                { icon: <Mic2 />, title: "Voiceover Engine", desc: "Studio-quality narration in 80+ languages with emotional range from professional to casual." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-8 rounded-2xl bg-background-dark border border-white/5 feature-card-glow transition-all"
                >
                  <div className="text-primary mb-6 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24" id="testimonials">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-100 mb-4 tracking-tight">Loved by Creators</h2>
              <p className="text-slate-400">Join over 50,000+ creators and brands using VidioLab.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  name: "Alex Rivera", 
                  role: "CMO, TechFlow", 
                  content: "VidioLab has completely changed how we produce social ads. What used to take days now takes minutes, and the quality is even better.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzZtYnFPN2gsa0UygBlwLUjYZlyAqhFQvy4Hs5FpfKS74g8dOtFX8T9VZFo4U2kGVjwJBqncZShshXrqxeqN45gLK94JgCIS3p9fEoUwQei0JA4HaK1ESQ3KUlHXYIMbfAjNxNxc0vSjpVNYpLCAJcyfjfrYlxUfLIE2N9CuZ3Uun5RsW9i0Xz5abi9ZSLfA1yU_8nHhgSkncc83KmzRrd3B8BkRipSJSrIC9tLRe-yj2Q8Qpkbha1QNNJBDIB0s5iSUIAyQv8qEUr"
                },
                { 
                  name: "Sarah Jenkins", 
                  role: "Independent Creator", 
                  content: "The AI avatars are scarily good. My audience couldn't believe they were looking at a digital double. Perfect for training videos.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeGSNH94W6RNM970-NGo2PRmMzlBIgjg60aDfPvcBOwwVexQS4UYnSlQ8QQVN69RXAf8EdB26p3jc85euu3-Qrl6NvIA--84fF6PWxs9r5KxKc9wRS9bef_ah0VcQRVDUbFcrOyZo42kiDuEGlL3Iayiw4DOhz_OAGrnsJdijKwdgcYsinOKD3bEuBlgwZSM4phghSAxWuKGOvQaGdi_S8gXsMudp7W7sz7HIOD8FXG9Z6PwlPAviQcXjb56Z0L9yUMWSVTH8uGZjY"
                },
                { 
                  name: "Marcus Chen", 
                  role: "Video Director", 
                  content: "The 4K export quality and the control over camera angles make it feel like a real virtual production studio. Simply magical.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBn753XD7kyVEsYcR5iDSauvX_PhCJ1aq9olY4RXZi_PUAaYt1Bsuxwu2n7DGHKaKIjDr48mBY-Sc3JShdGlT7UprHaIJ1udVe4VaP5IivGW8CICNMMJjwLSfU9a6ReeDpib4eHLFfyxPPrDLJHgvP4vM03djNeulrKJrzg-ad_VWs13nn3NvqeLw-mhrSQe0j8E3-r-7D-UgZzDr6eFzmGCWjjzGu0g7QObVY6x62SfsQC-V_4ul12psatNERfJ4rtZ-zzJy9v5kcs"
                }
              ].map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl bg-white/[0.03] border border-white/5 italic"
                >
                  <div className="flex gap-1 text-primary mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-slate-300 mb-8 leading-relaxed">"{t.content}"</p>
                  <div className="flex items-center gap-4 not-italic">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-800">
                      <img className="w-full h-full object-cover" src={t.img} alt={t.name} referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-100 text-sm">{t.name}</h4>
                      <p className="text-slate-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Table */}
        <section className="py-24 bg-white/[0.02]" id="pricing">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-100 mb-4 tracking-tight">Flexible Pricing</h2>
              <p className="text-slate-400">Scale your video production without scaling your budget.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {/* Starter */}
              <div className="p-8 rounded-2xl bg-background-dark border border-white/5 flex flex-col">
                <h3 className="text-xl font-bold text-slate-100 mb-2">Starter</h3>
                <p className="text-slate-400 text-sm mb-6">Perfect for individuals just getting started.</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold text-slate-100">$0</span>
                  <span className="text-slate-500">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {["5 videos per month", "720p resolution", "Access to 10 AI Avatars"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-lg border border-white/10 text-white font-bold hover:bg-white/5 transition-all">Get Started</button>
              </div>
              {/* Pro */}
              <div className="p-8 rounded-2xl bg-background-dark border-2 border-primary relative flex flex-col shadow-2xl shadow-primary/10">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">Most Popular</div>
                <h3 className="text-xl font-bold text-slate-100 mb-2">Pro</h3>
                <p className="text-slate-400 text-sm mb-6">For power users and small teams.</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold text-slate-100">$29</span>
                  <span className="text-slate-500">/mo</span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {["Unlimited 4K videos", "100+ AI Avatars", "Custom Voice Training", "Priority Rendering"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-lg bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">Upgrade Now</button>
              </div>
              {/* Enterprise */}
              <div className="p-8 rounded-2xl bg-background-dark border border-white/5 flex flex-col">
                <h3 className="text-xl font-bold text-slate-100 mb-2">Enterprise</h3>
                <p className="text-slate-400 text-sm mb-6">Custom solutions for large organizations.</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold text-slate-100">Custom</span>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {["Dedicated account manager", "SSO & Advanced Security", "API Access", "Unlimited Storage"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 rounded-lg border border-white/10 text-white font-bold hover:bg-white/5 transition-all">Contact Sales</button>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 overflow-hidden relative">
          <div className="absolute inset-0 bg-primary opacity-5"></div>
          <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-6 tracking-tight">Ready to revolutionize your video creation?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">Start your free trial today and create your first AI-generated cinematic masterpiece in minutes.</p>
            <button className="px-12 py-5 bg-primary text-white rounded-xl font-bold text-xl hover:scale-105 transition-all shadow-2xl shadow-primary/40">
              Create My First Video
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-background-dark border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 text-primary mb-6">
              <Film className="w-6 h-6 font-bold" />
              <span className="text-xl font-bold tracking-tight text-slate-100">VidioLab</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed">The future of video production. AI-powered cinematic generation for creators, by creators.</p>
          </div>
          <div>
            <h4 className="text-slate-100 font-bold mb-6 text-sm uppercase tracking-widest">Product</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-primary transition-colors" href="#">Features</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">AI Avatars</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Pricing</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">API</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-100 font-bold mb-6 text-sm uppercase tracking-widest">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-primary transition-colors" href="#">About</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Blog</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Careers</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-100 font-bold mb-6 text-sm uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-primary transition-colors" href="#">Terms</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Privacy</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">© 2024 VidioLab AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a className="text-slate-600 hover:text-primary transition-colors" href="#"><Share2 className="w-5 h-5" /></a>
            <a className="text-slate-600 hover:text-primary transition-colors" href="#"><Globe className="w-5 h-5" /></a>
            <a className="text-slate-600 hover:text-primary transition-colors" href="#"><Mail className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
