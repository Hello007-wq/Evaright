import React from 'react';
import { galleryImages } from '@/lib/mock-data/school';

export const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Life at Evaright Junior Academy</h2>
          <h3 className="font-display text-4xl font-bold">School Gallery</h3>
          <p className="text-muted-foreground">
            A glimpse into the daily activities and environment at Evaright Junior Academy.
          </p>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, idx) => (
            <div
              key={image.id}
              className={`group relative rounded-2xl overflow-hidden shadow-lg ${idx === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover aspect-video lg:aspect-auto min-h-[300px] group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform">
                  {image.title}
                </p>
              </div>
            </div>
          ))}

          {/* Logo card appended as last item */}
          <div className="group relative rounded-2xl overflow-hidden shadow-lg">
            <div className="w-full h-full bg-white flex items-center justify-center aspect-video lg:aspect-auto min-h-[300px]">
              <img src="/evaright logo.png" alt="Evaright Junior Academy logo" className="w-24 h-24 object-contain opacity-90" />
            </div>
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <p className="text-white font-bold text-lg translate-y-4 group-hover:translate-y-0 transition-transform">
                Evaright Junior Academy
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
