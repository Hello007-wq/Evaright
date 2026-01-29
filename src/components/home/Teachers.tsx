import React from 'react';
import { teachers } from '@/lib/mock-data/school';

export const Teachers = () => {
  return (
    <section id="teachers" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Our Educators</h2>
          <h3 className="font-display text-4xl font-bold">Meet Our Expert Teachers</h3>
          <p className="text-muted-foreground">
            Our staff consists of highly qualified professionals who are dedicated to the growth and development of every student.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher) => (
            <div key={teacher.id} className="group text-center space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-md">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg">{teacher.name}</h4>
                <p className="text-sm text-primary font-medium">{teacher.subject}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
