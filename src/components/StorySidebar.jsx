// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { User, Calendar, Clock, Eye, Heart, Book, Check } from 'lucide-react';

export function StorySidebar({
  story
}) {
  return <div className="space-y-6">
      {/* 作者信息 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <User className="w-5 h-5 mr-2 text-orange-500" />
            作者信息
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-medium">{story.author}</div>
              <div className="text-sm text-slate-400">作者</div>
            </div>
          </div>
          <div className="text-sm text-slate-400">
            <p>专注于红色故事创作，传承革命精神，弘扬正能量。</p>
          </div>
        </CardContent>
      </Card>

      {/* 故事统计 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Book className="w-5 h-5 mr-2 text-orange-500" />
            故事统计
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="flex items-center text-sm text-slate-400">
                <Eye className="w-4 h-4 mr-2" />
                阅读量
              </span>
              <span className="font-medium">{story.views}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center text-sm text-slate-400">
                <Heart className="w-4 h-4 mr-2" />
                点赞数
              </span>
              <span className="font-medium">{story.likes}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center text-sm text-slate-400">
                <Clock className="w-4 h-4 mr-2" />
                阅读时间
              </span>
              <span className="font-medium">{story.readTime}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center text-sm text-slate-400">
                <Calendar className="w-4 h-4 mr-2" />
                发布时间
              </span>
              <span className="font-medium">{story.date}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 故事状态 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Check className="w-5 h-5 mr-2 text-orange-500" />
            发布状态
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">当前状态</span>
            <span className="bg-green-500 text-white px-2 py-1 rounded text-xs flex items-center">
              <Check className="w-3 h-3 mr-1" />
              已发布
            </span>
          </div>
        </CardContent>
      </Card>
    </div>;
}