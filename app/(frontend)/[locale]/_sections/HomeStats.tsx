"use client";

import Container from "@/components/Container";
import { useState, useEffect, useRef } from "react";

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  duration?: number;
}

export default function StatsHero() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats: StatItem[] = [
    {
      value: 99,
      suffix: "%",
      label: "nöjda kunder",
      duration: 2000,
    },
    {
      value: 10,
      suffix: "+",
      label: "års erfarenhet",
      duration: 1500,
    },
    {
      value: 500,
      suffix: "+",
      label: "genomförda projekt",
      duration: 2500,
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          setInView(true);
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.0), rgba(0, 0, 0, 0.0)), url('./img/bg_graph.jpg')`,
      }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-red-600/20 rounded-full blur-3xl" />
      </div>

      <Container section className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, index) => (
            <StatCounter
              key={index}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              duration={stat.duration || 2000}
              shouldAnimate={inView}
              delay={index * 200}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  duration: number;
  shouldAnimate: boolean;
  delay: number;
}

function StatCounter({
  value,
  suffix = "",
  label,
  duration,
  shouldAnimate,
  delay,
}: StatCounterProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (shouldAnimate && !hasStarted) {
      const timer = setTimeout(() => {
        setHasStarted(true);

        const startTime = Date.now();
        const startValue = 0;
        const endValue = value;

        const updateValue = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Easing function for smooth animation
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);
          const newValue = Math.round(startValue + (endValue - startValue) * easeOutQuart);

          setCurrentValue(newValue);

          if (progress < 1) {
            requestAnimationFrame(updateValue);
          }
        };

        requestAnimationFrame(updateValue);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [shouldAnimate, hasStarted, value, duration, delay]);

  return (
    <div className="group">
      <div className="mb-4 transform transition-all duration-700 group-hover:scale-110">
        <div className="text-5xl md:text-6xl xl:text-7xl font-bold text-white mb-2 font-mono tracking-tighter">
          <span className="text-white">{currentValue}</span>
          <span className="text-white">{suffix}</span>
        </div>
        <div className="h-1 w-24 mx-auto bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
      </div>
      <h3 className="text-xl md:text-2xl text-gray-200 font-medium tracking-wide uppercase letter-spacing-wider">
        {label}
      </h3>
    </div>
  );
}
