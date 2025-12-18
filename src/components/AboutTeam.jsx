// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent } from '@/components/ui';

export function AboutTeam() {
  const teamMembers = [{
    name: "李明",
    role: "创始人 & 内容总监",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    description: "致力于红色文化研究10余年，专注于革命精神的传承与弘扬"
  }, {
    name: "王芳",
    role: "主编",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    description: "资深编辑，擅长用生动的语言讲述红色故事，让历史活起来"
  }, {
    name: "张华",
    role: "技术负责人",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    description: "负责平台技术架构，确保红色故事能够更好地传播"
  }];
  return <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">核心团队</h2>
          <p className="text-lg text-gray-600">一群热爱红色文化的追梦人</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <img src={member.avatar} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-red-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
}