import React from 'react';
import { Hero } from '@/components/home/Hero';
// import { About } from '@/components/layout/Sidebar';
import { About } from '@/components/home/About';
import { Subjects } from '@/components/home/Subjects';
import { Teachers } from '@/components/home/Teachers';
import { Gallery } from '@/components/home/Gallery';

const Home = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Subjects />
      <Teachers />
      <Gallery />
    </main>
  );
};

export default Home;
