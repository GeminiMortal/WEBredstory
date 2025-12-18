// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { BookOpen, Users, Award, Heart } from 'lucide-react';

export function AboutStats() {
  const stats = [{
    number: "100+",
    label: "红色故事",
    icon: BookOpen
  }, {
    number: "50K+",
    label: "读者",
    icon: Users
  }, {
    number: "4.8",
    label: "用户评分",
    icon: Award
  }, {
    number: "24/7",
    label: "在线服务",
    icon: Heart
  }];
  return <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">平台数据</h2>
          <p className="text-lg text-gray-600">用数字见证我们的成长与影响力</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
          const Icon = stat.icon;
          return <div key={index} className="text-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-10 h-10 text-red-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>;
        })}
        </div>
      </div>
    </section>;
}