// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Button } from '@/components/ui';
// @ts-ignore;
import { Search, Filter, Calendar, ExternalLink, Eye, Heart, MessageCircle, MoreHorizontal, Trash2, RefreshCw, BarChart3 } from 'lucide-react';

export function ShareHistory({
  shareHistory,
  onShareHistoryUpdate,
  onDeleteShare
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const filteredShareHistory = shareHistory.filter(item => {
    const matchesSearch = item.message.toLowerCase().includes(searchTerm.toLowerCase()) || item.platform.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || item.platform === filterPlatform;
    return matchesSearch && matchesPlatform;
  }).sort((a, b) => {
    let comparison = 0;
    switch (sortBy) {
      case 'date':
        comparison = new Date(a.timestamp) - new Date(b.timestamp);
        break;
      case 'platform':
        comparison = a.platform.localeCompare(b.platform);
        break;
      case 'clicks':
        comparison = a.clicks - b.clicks;
        break;
      case 'likes':
        comparison = a.likes - b.likes;
        break;
      default:
        comparison = 0;
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });
  const formatDate = dateString => {
    return new Date(dateString).toLocaleString('zh-CN');
  };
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
  const handleDeleteShare = shareId => {
    if (window.confirm('确定要删除这条分享记录吗？')) {
      onDeleteShare && onDeleteShare(shareId);
    }
  };
  const handleRefreshStats = shareId => {
    // 模拟刷新统计数据
    const updatedShare = shareHistory.find(item => item.id === shareId);
    if (updatedShare) {
      const refreshedShare = {
        ...updatedShare,
        clicks: updatedShare.clicks + Math.floor(Math.random() * 10),
        likes: updatedShare.likes + Math.floor(Math.random() * 5),
        comments: updatedShare.comments + Math.floor(Math.random() * 3)
      };
      onShareHistoryUpdate && onShareHistoryUpdate(refreshedShare);
    }
  };
  return <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-blue-500" />
            分享历史
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="搜索分享记录..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 bg-slate-700 text-white border-slate-600 w-48" />
            </div>
            <Select value={filterPlatform} onValueChange={setFilterPlatform}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部平台</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="direct">直接链接</SelectItem>
              </SelectContent>
            </Select>
            <Select value={`${sortBy}-${sortOrder}`} onValueChange={value => {
            const [sort, order] = value.split('-');
            setSortBy(sort);
            setSortOrder(order);
          }}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">最新优先</SelectItem>
                <SelectItem value="date-asc">最旧优先</SelectItem>
                <SelectItem value="platform-asc">平台 A-Z</SelectItem>
                <SelectItem value="platform-desc">平台 Z-A</SelectItem>
                <SelectItem value="clicks-desc">点击量降序</SelectItem>
                <SelectItem value="clicks-asc">点击量升序</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {filteredShareHistory.length === 0 ? <div className="text-center py-8">
            <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">暂无分享记录</h3>
            <p className="text-slate-400">开始分享您的故事到各个平台</p>
          </div> : <div className="space-y-3">
            {filteredShareHistory.map(share => <div key={share.id} className="bg-slate-700 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center text-lg">
                      {getPlatformIcon(share.platform)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className={`font-medium capitalize ${getPlatformColor(share.platform)}`}>
                          {share.platform}
                        </span>
                        <span className="text-xs text-slate-400">
                          {formatDate(share.timestamp)}
                        </span>
                      </div>
                      <p className="text-white text-sm mb-2 truncate">{share.message}</p>
                      <div className="flex items-center space-x-4 text-xs text-slate-400">
                        <span className="flex items-center">
                          <Eye className="w-3 h-3 mr-1" />
                          {share.clicks} 点击
                        </span>
                        <span className="flex items-center">
                          <Heart className="w-3 h-3 mr-1" />
                          {share.likes} 点赞
                        </span>
                        <span className="flex items-center">
                          <MessageCircle className="w-3 h-3 mr-1" />
                          {share.comments} 评论
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" onClick={() => window.open(share.url, '_blank')} variant="ghost" className="text-slate-400 hover:text-white">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button size="sm" onClick={() => handleRefreshStats(share.id)} variant="ghost" className="text-slate-400 hover:text-white">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                    <Button size="sm" onClick={() => handleDeleteShare(share.id)} variant="ghost" className="text-slate-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>)}
          </div>}
      </CardContent>
    </Card>;
}