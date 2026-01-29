import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero = () => {
  return (
    <section className="relative pt-20 pb-12 lg:pt-28 lg:pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              <Star size={14} className="fill-primary" />
              <span className="text-xs font-bold uppercase tracking-wider">Welcome to Excellence</span>
            </div>

            <h1 className="font-display text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
              Building Bright <span className="text-primary">Futures</span> from the Start
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Evaright Junior School is dedicated to providing a foundational education that sparks curiosity, fosters creativity, and prepares every child for a lifetime of success.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/signup">
                <Button size="lg" className="h-14 px-8 text-base font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                  Enroll Your Child
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
              <a href="#about">
                <Button variant="outline" size="lg" className="h-14 px-8 text-base font-bold hover:bg-slate-50">
                  Learn More
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=student${i}`}
                      alt="Student"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground">500+</span> happy students enrolled this year
              </p>
            </div>
          </div>

          <div className="relative lg:ml-8">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl animate-slide-up">
              <img
                src="/hero1.jfif"
                alt="Students in classroom"
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Floating cards */}
            <div className="absolute -bottom-6 -left-6 md:-left-12 z-20 bg-white p-6 rounded-2xl shadow-xl border border-border flex items-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center text-white">
                <Star size={24} />
              </div>
              <div>
                <p className="text-sm font-bold">Top Rated School</p>
                <p className="text-xs text-muted-foreground">Ministry of Education</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
