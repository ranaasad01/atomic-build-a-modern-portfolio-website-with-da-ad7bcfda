"use client";

import { useRef, useEffect, useState } from "react";
import { MapPin, Calendar, Briefcase, Coffee, Star, Award } from 'lucide-react';
import Image from "next/image";

const stats = [
  { icon: Briefcase, label: "Years Experience", value: "5+" },
  { icon: Star, label: "Projects Completed", value: "40+" },
  { icon: Coffee, label: "Cups of Coffee", value: "Infinite" },
  { icon: Award, label: "Happy Clients", value: "30+" },
];

function getTransition(delay: number) {
  return "opacity 0.7s ease " + delay + "s, transform 0.7s ease " + delay + "s";
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(30px)",
            transition: getTransition(0),
          }}
        >
          <p className="text-indigo-500 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            Get to know me
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className="relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0px)" : "translateX(-40px)",
              transition: getTransition(0.1),
            }}
          >
            <div className="relative mx-auto w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 rotate-6 opacity-20" />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 -rotate-3 opacity-10" />
              <div className="relative rounded-2xl overflow-hidden w-full h-full border-2 border-indigo-500/20">
                <Image
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdL939aCGMiCzkd1Z0dHMxesF5cRhx1tBQoA&s"
                  alt="Alex Morgan - Full Stack Developer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 320px, 384px"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white dark:bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Top Rated</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Developer</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-white dark:bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-100 dark:border-slate-700">
                <div className="text-center">
                  <p className="text-2xl font-bold text-indigo-500">5+</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Years Exp.</p>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0px)" : "translateX(40px)",
              transition: getTransition(0.2),
            }}
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Passionate developer building the future of the web
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              I&apos;m a full-stack developer with 5+ years of experience crafting high-performance
              web applications. I specialize in React and Next.js ecosystems, with a deep passion
              for creating intuitive user experiences backed by robust, scalable architectures.
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me contributing to open source projects,
              writing technical articles, or exploring the latest in AI and machine learning.
              I believe great software is built at the intersection of technical excellence
              and thoughtful design.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                <MapPin className="w-4 h-4 text-indigo-500" />
                San Francisco, CA
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                <Calendar className="w-4 h-4 text-indigo-500" />
                Available from Jan 2025
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-500/10 rounded-lg text-sm text-green-700 dark:text-green-400">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open to work
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0px)" : "translateY(20px)",
                    transition: getTransition(0.3 + i * 0.1),
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                      <stat.icon className="w-4 h-4 text-indigo-500" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
