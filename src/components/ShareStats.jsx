// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { BarChart3, TrendingUp, Users, Eye, Heart, MessageCircle, Share2, Calendar, Clock, Globe, Target, Zap } from 'lucide-react';

export function ShareStats({
  shareStats,
  shareHistory
}) {
  const totalClicks = shareHistory.reduce((sum, share) => sum + share.clicks, 0);
  const totalLikes = shareHistory.reduce((sum, share) => sum + share.likes, 0);
  const totalComments = shareHistory.reduce((sum, share) => sum + share.comments, 0);
  const averageClicks = shareHistory.length > 0 ? Math.round(totalClicks / shareHistory.length) : 0;
  const bestPerformingPlatform = shareHistory.length > 0 ? shareHistory.reduce((best, share) => share.clicks > best.clicks ? share : best, shareHistory[0]) : null;
  const getPlatformIcon = platform => {
    switch (platform) {
      case 'facebook':
        return '📘';
      case 'twitter':
        return '🐦';
      case 'linkedin':
        return '💼';
      case 'instagram':
        return '📷';
      case 'direct':
        return '🔗';
      default:
        return '📱';
    }
  };
  const getPlatformColor = platform => {
    switch (platform) {
      case 'facebook':
        return 'text-blue-500';
      case 'twitter':
        return 'text-sky-500';
      case 'linkedin':
        return 'text-blue-700';
      case 'instagram':
        return 'text-pink-500';
      case 'direct':
        return 'text-green-500';
      default:
        return 'text-slate-500';
    }
  };
  return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Share2 className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-white text-lg font-semibold">{shareStats.totalShares}</p>
              <p className="text-slate-400 text-sm">总分享次数</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Eye className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-white text-lg font-semibold">{totalClicks}</p>
              <p className="text-slate-400 text-sm">总点击量</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <p className="text-white text-lg font-semibold">{totalLikes}</p>
              <p className="text-slate-400 text-sm">总点赞数</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-white text-lg font-semibold">{totalComments}</p>
              <p className="text-slate-400 text-sm">总评论数</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 平台分布 */}
      <Card className="bg-slate-800 border-slate-700 md:col-span-2 lg:col-span-4">
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-500" />
            平台分布
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(shareStats).filter(([key]) => key !== 'totalShares').map(([platform, count]) => {
            if (count === 0) return null;
            return <div key={platform} className="text-center">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-2xl mb-2">
                  {getPlatformIcon(platform)}
                </div>
                <p className={`font-medium capitalize ${getPlatformColor(platform)}`}>
                  {platform}
                </p>
                <p className="text-2xl font-bold text-white">{count}</p>
                <p className="text-sm text-slate-400">次分享</p>
              </div>;
          })}
          </div>
        </CardContent>
      </Card>

      {/* 最佳表现 */}
      {bestPerformingPlatform && <Card className="bg-slate-800 border-slate-700 md:col-span-2 lg:col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
              最佳表现
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center text-lg">
                    {getPlatformIcon(bestPerformingPlatform.platform)}
                  </div>
                  <span className={`font-medium capitalize ${getPlatformColor(bestPerformingPlatform.platform)}`}>
                    {bestPerformingPlatform.platform}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-1">最高点击量</p>
                <p className="text-xl font-bold text-white">{bestPerformingPlatform.clicks}</p>
              </div>
              
              <div className="bg-slate-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="w-5 h-5 text-orange-500" />
                  <span className="font-medium text-white">平均点击</span>
                </div>
                <p className="text-sm text-slate-400 mb-1">每次分享平均</p>
                <p className="text-xl font-bold text-white">{averageClicks}</p>
              </div>
              
              <div className="bg-slate-700 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap className="w-5 h-5 text-yellow-500" />
                  <span className="font-medium text-white">互动率</span>
                </div>
                <p className="text-sm text-slate-400 mb-1">点赞+评论/点击</p>
                <p className="text-xl font-bold text-white">
                  {totalClicks > 0 ? Math.round((totalLikes + totalComments) / totalClicks * 100) : 0}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>}
    </div>;
}