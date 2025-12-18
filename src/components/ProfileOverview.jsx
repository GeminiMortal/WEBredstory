// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { TrendingUp, Book, Award, Eye, Heart } from 'lucide-react';

export function ProfileOverview({
  profileData,
  stats,
  myStories,
  onStoryClick
}) {
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* 详细统计 */}
      <div className="md:col-span-2 space-y-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-orange-500" />
              数据概览
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-slate-700 rounded-lg">
                <div className="text-2xl font-bold text-white">{stats.views}</div>
                <div className="text-sm text-slate-400">总阅读量</div>
              </div>
              <div className="text-center p-4 bg-slate-700 rounded-lg">
                <div className="text-2xl font-bold text-white">{stats.likes}</div>
                <div className="text-sm text-slate-400">总点赞数</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 最近故事 */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Book className="w-5 h-5 mr-2 text-orange-500" />
              最近故事
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myStories.slice(0, 3).map(story => <div key={story.id} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg cursor-pointer hover:bg-slate-600 transition-colors" onClick={() => onStoryClick(story.id)}>
                  <div className="flex-1">
                    <h4 className="font-medium text-white mb-1">{story.title}</h4>
                    <p className="text-sm text-slate-400 line-clamp-1">{story.excerpt}</p>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-slate-400">
                    <span className="flex items-center">
                      <Eye className="w-3 h-3 mr-1" />
                      {story.views}
                    </span>
                    <span className="flex items-center">
                      <Heart className="w-3 h-3 mr-1" />
                      {story.likes}
                    </span>
                  </div>
                </div>)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 成就徽章 */}
      <div className="space-y-6">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="w-5 h-5 mr-2 text-orange-500" />
              成就徽章
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-3 bg-slate-700 rounded-lg">
                <div className="text-2xl mb-1">🏆</div>
                <div className="text-xs text-slate-400">优秀作者</div>
              </div>
              <div className="text-center p-3 bg-slate-700 rounded-lg">
                <div className="text-2xl mb-1">📚</div>
                <div className="text-xs text-slate-400">故事达人</div>
              </div>
              <div className="text-center p-3 bg-slate-700 rounded-lg">
                <div className="text-2xl mb-1">❤️</div>
                <div className="text-xs text-slate-400">人气作者</div>
              </div>
              <div className="text-center p-3 bg-slate-700 rounded-lg">
                <div className="text-2xl mb-1">🌟</div>
                <div className="text-xs text-slate-400">新锐作者</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 活动状态 */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle>活动状态</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">本周活跃度</span>
                <span className="text-orange-500">高</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">连续创作</span>
                <span className="text-white">7天</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">本月发布</span>
                <span className="text-white">3篇</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>;
}