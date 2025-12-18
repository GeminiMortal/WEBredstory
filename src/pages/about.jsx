// @ts-ignore;
import React from 'react';

// @ts-ignore;
import { AboutHero } from '@/components/AboutHero';
// @ts-ignore;
import { AboutMission } from '@/components/AboutMission';
// @ts-ignore;
import { AboutValues } from '@/components/AboutValues';
// @ts-ignore;
import { AboutStats } from '@/components/AboutStats';
// @ts-ignore;
import { AboutTeam } from '@/components/AboutTeam';
// @ts-ignore;
import { Footer } from '@/components/Footer';
export default function About(props) {
  const {
    $w
  } = props;
  return <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'home'
            })} className="text-2xl font-bold text-red-600 hover:text-red-700">
                红色故事
              </button>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'home'
            })} className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                首页
              </button>
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'stories'
            })} className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                故事列表
              </button>
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'about'
            })} className="text-gray-900 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                关于我们
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* 页面内容 */}
      <AboutHero $w={$w} />
      <AboutMission $w={$w} />
      <AboutValues />
      <AboutStats />
      <AboutTeam />
      
      {/* 页脚 */}
      <Footer $w={$w} />
    </div>;
}