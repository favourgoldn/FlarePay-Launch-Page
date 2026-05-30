import { motion } from "motion/react";
import { ArrowRight, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-fuchsia-600 text-white text-sm font-medium py-2 px-4 text-center flex items-center justify-center gap-2">
        <span className="hidden sm:inline">Launch Week Special — Get 3 Months Free</span>
        <span className="sm:hidden">Launch Week Special!</span>
        <a href="#offer" className="underline hover:text-blue-100 flex items-center gap-1">
          Claim Offer <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Main Nav */}
      <div className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <span className="text-white font-display font-bold text-xl leading-none">F</span>
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-white">FlarePay</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#showcase" className="hover:text-white transition-colors">Showcase</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Customers</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="#login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Log in</a>
            <a href="#cta" className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              Get Early Access
            </a>
          </div>

          <button className="md:hidden text-slate-300 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
