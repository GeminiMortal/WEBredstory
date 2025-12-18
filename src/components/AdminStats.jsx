// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { Book, Edit, Eye, TrendingUp } from 'lucide-react';

export function AdminStats({
  stats
}) {
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat, index) => {
      const Icon = stat.icon;
      return <Card key={index} className="bg-slate-800 border-slate-700 hover:shadow-lg transition-all hover:-translate-y-1">
          <CardContent className="p-6 flex items-center">
            <div className={`${stat.color} p-3 rounded-lg mr-4`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-slate-400">{stat.title}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </div>
          </CardContent>
        </Card>;
    })}
    </div>;
}