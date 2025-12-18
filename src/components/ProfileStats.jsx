// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { TrendingUp, Eye, Heart, Users, Calendar, BarChart3, Book } from 'lucide-react';

export function ProfileStats({
  stats
}) {
  return <div className="space-y-6">
      {/* 总览统计 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-blue-500 p-3 rounded-lg mr-4">
                <Book className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.stories}</div>
                <div className="text-sm text-slate-400">发布故事</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-green-500 p-3 rounded-lg mr-4">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.views}</div>
                <div className="text-sm text-slate-400">总阅读量</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-red-500 p-3 rounded-lg mr-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.likes}</div>
                <div className="text-sm text-slate-400">总点赞数</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="bg-purple-500 p-3 rounded-lg mr-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold">{stats.followers}</div>
                <div className="text-sm text-slate-400">关注者</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 详细统计 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-orange-500" />
              增长趋势
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">本月新增阅读</span>
                <span className="text-green-500">+234</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">本月新增点赞</span>
                <span className="text-green-500">+45</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">本月新增关注</span>
                <span className="text-green-500">+12</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-orange-500" />
              内容分析
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">平均阅读量</span>
                <span className="text-white">288</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">平均点赞率</span>
                <span className="text-white">6.8%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">互动率</span>
                <span className="text-white">12.3%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 时间统计 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-orange-500" />
            时间统计
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-slate-700 rounded-lg">
              <div className="text-xl font-bold text-white">7</div>
              <div className="text-sm text-slate-400">连续创作天数</div>
            </div>
            <div className="text-center p-4 bg-slate-700 rounded-lg">
              <div className="text-xl font-bold text-white">45</div>
              <div className="text-sm text-slate-400">总创作天数</div>
            </div>
            <div className="text-center p-4 bg-slate-700 rounded-lg">
              <div className="text-xl font-bold text-white">3.2</div>
              <div className="text-sm text-slate-400">平均每周发布</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>;
}