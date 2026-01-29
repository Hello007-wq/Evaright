import React from 'react';
import { Star, Users, BookOpen, Award } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white scroll-mt-20 lg:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-primary font-bold tracking-widest uppercase text-sm">About Us</p>
          <h2 className="font-display text-4xl font-bold">Evaright Junior Academy</h2>
          <p className="text-muted-foreground">
            We nurture curiosity, character, and confidence through a caring community, creative learning,
            and strong partnerships with families.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Copy + Features */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                <Star size={14} className="fill-primary" />
                <span className="text-xs font-bold uppercase tracking-wider">Our Mission</span>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We provide a solid foundation for lifelong learning by blending strong academics with values,
                arts, sport, and technology.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 rounded-2xl border border-border hover:border-primary/40 hover:shadow-md transition-all">
                <Users className="text-primary mb-3" size={22} />
                <p className="font-bold">Caring Community</p>
                <p className="text-sm text-muted-foreground">Small classes and supportive teachers.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-border hover:border-primary/40 hover:shadow-md transition-all">
                <BookOpen className="text-primary mb-3" size={22} />
                <p className="font-bold">Rich Curriculum</p>
                <p className="text-sm text-muted-foreground">Balanced academics and co-curriculars.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-border hover:border-primary/40 hover:shadow-md transition-all">
                <Award className="text-primary mb-3" size={22} />
                <p className="font-bold">Holistic Growth</p>
                <p className="text-sm text-muted-foreground">Character, creativity, leadership.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-border hover:border-primary/40 hover:shadow-md transition-all">
                <Star className="text-primary mb-3" size={22} />
                <p className="font-bold">Future Ready</p>
                <p className="text-sm text-muted-foreground">Digital skills and problem solving.</p>
              </div>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 pt-2">
              <div>
                <p className="text-3xl font-display font-bold">500+</p>
                <p className="text-sm text-muted-foreground">Happy Students</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold">30+</p>
                <p className="text-sm text-muted-foreground">Qualified Teachers</p>
              </div>
              <div>
                <p className="text-3xl font-display font-bold">2010</p>
                <p className="text-sm text-muted-foreground">Established</p>
              </div>
            </div>
          </div>

          {/* Principal card */}
          <div className="relative lg:ml-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border bg-white">
              <img
                src="/principal.png"
                alt="Principal"
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            {/* Caption card */}
            <div className="absolute -bottom-6 -left-6 md:-left-12 z-10 bg-white p-5 rounded-2xl shadow-xl border border-border">
              <p className="text-sm font-bold">Head of School</p>
              <p className="text-xs text-muted-foreground">Evaright Junior Academy</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
