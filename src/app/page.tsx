"use client";

import AppLayout from "@/components/layout/AppLayout";
import Link from "next/link";
import { ArrowRight, Zap, Lock, Share2, Sparkles, Rocket } from "lucide-react";

export default function Home() {
  return (
    <AppLayout>
      {/* Hero Section */}
      <div className="min-h-[85vh] flex flex-col justify-center items-center text-center space-y-8 relative overflow-hidden py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm animate-in fade-in slide-in-from-top-4 duration-700">
          <Zap size={16} className="text-purple-400" />
          <span className="text-sm font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-poppins font-semibold">
            The Ultimate Interview Preparation Hub
          </span>
        </div>

        {/* Main Heading */}
        <div className="space-y-6 animate-in fade-in slide-in-from-top-8 duration-1000 max-w-4xl">
          <h1 className="font-poppins font-black text-6xl md:text-7xl lg:text-8xl tracking-tight leading-none">
            <span className="block text-white">Master Your</span>
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
              Interview Game
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-inter font-normal">
            Save, organize, and revise interview questions. Your personal vault for interview mastery with
            intelligent translations and smart categorization.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Link
            href="/add"
            className="group relative px-8 py-4 rounded-xl font-poppins font-bold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:-translate-y-1"
          >
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-cyan-500/50"></div>

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Content */}
            <span className="relative flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300">
              Add Your First Question
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </Link>

          <Link
            href="/questions"
            className="group px-8 py-4 rounded-xl font-poppins font-bold text-white border-2 border-slate-600/50 hover:border-cyan-500/50 bg-slate-800/40 hover:bg-cyan-500/10 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
          >
            <span className="flex items-center gap-2">
              Explore Questions
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl w-full px-4 animate-in fade-in slide-in-from-bottom-8 duration-1200 delay-300">
          {[
            {
              icon: Lock,
              title: "Secure Storage",
              desc: "Your questions are safely stored in your personal vault",
              color: "from-blue-500/20",
            },
            {
              icon: Zap,
              title: "Smart Organization",
              desc: "Auto-categorized questions with intelligent tagging",
              color: "from-yellow-500/20",
            },
            {
              icon: Share2,
              title: "Multi-Language",
              desc: "English & Bengali support for broader reach",
              color: "from-purple-500/20",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 bg-gradient-to-br from-slate-900/50 to-slate-800/50 p-6 hover:shadow-lg transition-all duration-500 hover:scale-105 backdrop-blur-sm"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} to-transparent p-2.5 mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                <feature.icon className="w-full h-full text-cyan-400" />
              </div>
              <h3 className="font-poppins font-bold text-white mb-2 text-lg">{feature.title}</h3>
              <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors font-inter">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-4 mt-16 max-w-2xl w-full px-4">
          {[
            { label: "Questions", value: "1000+" },
            { label: "Categories", value: "5+" },
            { label: "Languages", value: "2" },
          ].map((stat, i) => (
            <div
              key={i}
              className="text-center p-4 rounded-xl border border-slate-700/50 bg-slate-900/30 backdrop-blur-sm"
            >
              <div className="text-lg md:text-3xl font-poppins font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-slate-400 mt-1 font-inter">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex items-start justify-center pt-2">
            <div className="w-1 h-2 bg-gradient-to-b from-cyan-400 to-transparent rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-20 py-16 px-6 rounded-2xl border border-slate-700/50 bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-sm">
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <div className="flex justify-center gap-2">
            <Sparkles size={24} className="text-purple-400 animate-pulse" />
            <Rocket size={24} className="text-cyan-400 animate-pulse animation-delay-1000" />
          </div>

          <h2 className="font-poppins font-black text-3xl md:text-4xl text-white">
            Ready to Transform Your Interview Prep?
          </h2>

          <p className="text-slate-400 font-inter text-lg">
            Join thousands of interview candidates who've mastered their craft with Interview Vault.
          </p>

          <Link
            href="/add"
            className="inline-block group relative px-8 py-4 rounded-xl font-poppins font-bold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-red-500/50"></div>
            <span className="relative flex items-center gap-2">
              Start Now
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
            </span>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}