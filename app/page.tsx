"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg tracking-tight">
            OSAS
          </Link>
          <div className="flex items-center gap-6">
            <Button variant="ghost" asChild className="text-slate-600 hover:text-slate-900">
              <Link href="/signin">Sign in</Link>
            </Button>
            <Button asChild className="bg-slate-900 hover:bg-slate-800 text-white">
              <Link href="/signup">Get started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url(https://framerusercontent.com/images/9atBfnDLJP0XjScT7gXB9lzptS8.png)'}}>
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-white/60 -z-10"></div>

        <div className="max-w-5xl w-full space-y-16 text-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight text-slate-900">
              India's leading B2B marketplace
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-slate-600 font-normal leading-relaxed mx-auto max-w-3xl">
              Connect wholesalers and retailers across India. Streamline your supply chain with GST-compliant invoicing, real-time inventory, and seamless payments.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 h-12 text-base">
              <Link href="/signup">
                Start your business
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-slate-900 text-slate-900 hover:bg-slate-50 font-semibold rounded-xl px-8 h-12 text-base bg-slate-50">
              <Link href="/signin">Sign in</Link>
            </Button>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 pt-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-slate-900"></div>
              <span className="text-xs md:text-sm text-slate-700 font-medium">Real-time Inventory</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-slate-400"></div>
              <span className="text-xs md:text-sm text-slate-600 font-medium">GST Compliant</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-slate-400"></div>
              <span className="text-xs md:text-sm text-slate-600 font-medium">Seamless Payments</span>
            </div>
          </div>

     
        </div>
      </section>

      
      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="space-y-2 text-center">
            <p className="font-semibold tracking-tight">OSAS - Onlisne Sales and Supply System</p>
            <p className="text-sm text-slate-600 font-normal">
              Connecting wholesalers and retailers across India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
