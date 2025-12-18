// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { ChevronRight } from 'lucide-react';

export function AboutMission({
  $w
}) {
  return <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">我们的使命</h2>
            <p className="text-lg text-gray-600 mb-6">
              红色故事平台致力于收集、整理和传播中国革命历史中的感人故事，通过现代化的技术手段和生动的叙述方式，让更多人了解革命先辈的崇高精神，传承红色基因。
            </p>
            <p className="text-lg text-gray-600 mb-8">
              我们相信，每一个红色故事都是一座精神丰碑，每一段革命历史都是一面镜子。通过讲述这些故事，我们希望能够激励当代人不忘初心、牢记使命，在新时代继续奋斗。
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => $w.utils.navigateTo({
              pageId: 'stories'
            })} className="bg-red-600 hover:bg-red-700">
                浏览故事
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                联系我们
              </Button>
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=600&h=400&fit=crop" alt="红色文化" className="rounded-lg shadow-xl" />
          </div>
        </div>
      </div>
    </section>;
}