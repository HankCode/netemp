"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { ChevronLeft, ChevronRight, Quote, Star, Users2 } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export default function HomeTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Marketing Director",
      company: "TechStart AB",
      content:
        "Working with this team transformed our digital presence completely. Our lead generation increased by 340% within just 3 months. Their strategic approach and attention to detail is unmatched.",
      avatar: "",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "CEO",
      company: "Innovation Labs",
      content:
        "The digital growth system they built for us delivered results beyond our expectations. We went from struggling with online visibility to becoming a market leader in our niche.",
      avatar: "",
      rating: 5,
    },
    {
      id: 3,
      name: "Emma Lindqvist",
      title: "Founder",
      company: "Nordic Design Co",
      content:
        "Their expertise in UX design and conversion optimization helped us achieve a 280% increase in sales. The team truly understands what drives customer behavior and business growth.",
      avatar: "",
      rating: 5,
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <Container className="relative lg:!pb-48" section>
      <div className="text-center">
        <HeadingKicker>
          <Users2 className="w-4 h-4" />
          Client Success Stories
        </HeadingKicker>
        <h1 className="relative max-w-4xl mx-auto">
          What Our{" "}
          <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            Clients Say
          </span>
        </h1>
        <p className="text-zinc-400 mt-6 max-w-3xl mx-auto text-lg">
          Real results from real businesses. See how our digital growth systems have transformed
          companies across Scandinavia.
        </p>
      </div>

      <div className="relative lg:mt-12 mt-10">
        {/* Main Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="p-8 md:p-12 rounded-xl transition-all duration-500 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg relative">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 text-primary opacity-50">
              <Quote className="w-8 h-8" />
            </div>

            {/* Content */}
            <div className="pt-8">
              {/* Stars */}
              <div className="flex items-center justify-center mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-xl md:text-2xl text-white text-center leading-relaxed mb-8 font-medium">
                &quot;{currentTestimonial.content}&quot;
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center justify-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-primary/30">
                  <Image
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-center">
                  <h4 className="text-lg font-medium text-white">{currentTestimonial.name}</h4>
                  <p className="text-primary text-sm">{currentTestimonial.title}</p>
                  <p className="text-zinc-400 text-sm">{currentTestimonial.company}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mt-8">
          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 border border-zinc-600 hover:border-primary transition-all duration-200 group"
          >
            <ChevronLeft className="w-5 h-5 text-zinc-400 group-hover:text-primary" />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-primary scale-110" : "bg-zinc-600 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 border border-zinc-600 hover:border-primary transition-all duration-200 group"
          >
            <ChevronRight className="w-5 h-5 text-zinc-400 group-hover:text-primary" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="max-w-md mx-auto mt-6">
          <div className="w-full bg-gray-800 rounded-full h-1 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / testimonials.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] text-center">
            <div className="text-3xl font-bold mb-2 text-white">50+</div>
            <div className="text-zinc-400">Happy Clients</div>
          </div>
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] text-center">
            <div className="text-3xl font-bold mb-2 text-white">4.9/5</div>
            <div className="text-zinc-400">Average Rating</div>
          </div>
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02] text-center">
            <div className="text-3xl font-bold mb-2 text-white">340%</div>
            <div className="text-zinc-400">Average Growth</div>
          </div>
        </div>
      </div>
    </Container>
  );
}
