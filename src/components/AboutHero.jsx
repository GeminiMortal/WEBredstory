// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { ChevronRight } from 'lucide-react';

export function AboutHero({
  $w
}) {
  return <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">关于我们</h1>
        <p className="text-xl text-red-100 max-w-3xl mx-auto">
          致力于传承红色基因，弘扬革命精神，让红色故事在新时代绽放新的光芒
        </p>
      </div>
    </section>;
}