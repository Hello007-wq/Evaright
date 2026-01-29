import React from 'react';
import * as LucideIcons from 'lucide-react';
import { subjects } from '@/lib/mock-data/school';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/button'; // Wait, I meant '@/components/ui/card'
// I'll use standard divs for cards for more control over hover animations

export const Subjects = () => {
  return (
    <section id="subjects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Our Curriculum</h2>
          <h3 className="font-display text-4xl font-bold">What We Offer</h3>
          <p className="text-muted-foreground">
            Our comprehensive curriculum is designed to provide a solid foundation across a wide range of academic and creative disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((subject) => {
            const Icon = (LucideIcons as any)[subject.icon];
            return (
              <div
                key={subject.id}
                className="group p-8 bg-white rounded-2xl border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  {Icon && <Icon size={28} />}
                </div>
                <h4 className="font-display font-bold text-xl mb-3">{subject.name}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {subject.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
