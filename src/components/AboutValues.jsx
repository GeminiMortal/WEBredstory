// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { Heart, Target, Users, Award } from 'lucide-react';

export function AboutValues() {
  const values = [{
    icon: Heart,
    title: "传承",
    description: "传承红色基因，让革命精神代代相传，永续发展"
  }, {
    icon: Target,
    title: "创新",
    description: "用现代化的方式讲述红色故事，让历史焕发新的生机"
  }, {
    icon: Users,
    title: "服务",
    description: "全心全意为人民服务，让红色文化惠及更多群众"
  }, {
    icon: Award,
    title: "品质",
    description: "严格把控内容质量，确保每一个故事都真实准确、生动感人"
  }];
  return <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">核心价值观</h2>
          <p className="text-lg text-gray-600">我们始终坚持的原则和信念</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
          const Icon = value.icon;
          return <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-red-600" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>;
        })}
        </div>
      </div>
    </section>;
}