// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { Share2, Check, ArrowRight } from 'lucide-react';

// @ts-ignore;
import { ShareStoryInfo } from '@/components/ShareStoryInfo';
// @ts-ignore;
import { ShareSocialPlatforms } from '@/components/ShareSocialPlatforms';
// @ts-ignore;
import { ShareHistory } from '@/components/ShareHistory';
// @ts-ignore;
import { ShareStats } from '@/components/ShareStats';
// @ts-ignore;
import { ShareCustomOptions } from '@/components/ShareCustomOptions';
export default function SharePage(props) {
  const {
    $w
  } = props;
  const [storyData, setStoryData] = useState(null);
  const [shareUrl, setShareUrl] = useState('');
  const [shareTitle, setShareTitle] = useState('');
  const [shareDescription, setShareDescription] = useState('');
  const [shareHistory, setShareHistory] = useState([]);
  const [shareStats, setShareStats] = useState({
    totalShares: 0,
    facebook: 0,
    twitter: 0,
    linkedin: 0,
    instagram: 0,
    direct: 0
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('share');

  // 模拟加载故事数据
  useEffect(() => {
    loadStoryData();
  }, []);
  const loadStoryData = async () => {
    setIsLoading(true);
    try {
      // 模拟从API加载故事数据
      const mockStoryData = {
        id: '123',
        title: '春天的故事',
        description: '这是一个关于春天的美丽故事，讲述了万物复苏的景象和人们的喜悦心情。',
        coverImage: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop',
        author: '张三',
        publishDate: '2025-01-15T10:30:00Z',
        category: '生活',
        tags: ['春天', '生活', '故事'],
        readTime: '5分钟阅读',
        language: 'zh-CN',
        views: 1234,
        likes: 89,
        comments: 23,
        bookmarks: 67,
        url: 'https://example.com/story/123'
      };
      const mockShareHistory = [{
        id: 1,
        platform: 'facebook',
        url: 'https://facebook.com/share/123',
        message: '分享了一个关于春天的故事',
        timestamp: '2025-01-15T11:00:00Z',
        clicks: 45,
        likes: 12,
        comments: 3
      }, {
        id: 2,
        platform: 'twitter',
        url: 'https://twitter.com/status/123',
        message: '春天的故事 #春天 #生活',
        timestamp: '2025-01-15T11:30:00Z',
        clicks: 23,
        likes: 8,
        comments: 2
      }, {
        id: 3,
        platform: 'direct',
        url: 'https://example.com/story/123',
        message: '直接分享链接',
        timestamp: '2025-01-15T12:00:00Z',
        clicks: 67,
        likes: 0,
        comments: 0
      }];
      const mockShareStats = {
        totalShares: 3,
        facebook: 1,
        twitter: 1,
        linkedin: 0,
        instagram: 0,
        direct: 1
      };
      setStoryData(mockStoryData);
      setShareUrl(mockStoryData.url);
      setShareTitle(mockStoryData.title);
      setShareDescription(mockStoryData.description);
      setShareHistory(mockShareHistory);
      setShareStats(mockShareStats);
    } catch (error) {
      console.error('加载故事数据失败:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleShareSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };
  const handleShareHistoryUpdate = newShare => {
    setShareHistory(prev => [newShare, ...prev]);
    setShareStats(prev => ({
      ...prev,
      [newShare.platform]: prev[newShare.platform] + 1,
      totalShares: prev.totalShares + 1
    }));
  };
  const handleDeleteShare = shareId => {
    const shareToDelete = shareHistory.find(item => item.id === shareId);
    if (shareToDelete) {
      setShareHistory(prev => prev.filter(item => item.id !== shareId));
      setShareStats(prev => ({
        ...prev,
        [shareToDelete.platform]: Math.max(0, prev[shareToDelete.platform] - 1),
        totalShares: Math.max(0, prev.totalShares - 1)
      }));
    }
  };
  const handleCustomShare = customOptions => {
    // 处理自定义分享逻辑
    console.log('应用自定义分享选项:', customOptions);
    handleShareSuccess();
  };
  if (isLoading) {
    return <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        <span className="ml-3 text-slate-400">加载中...</span>
      </div>;
  }
  return <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* 成功提示 */}
      {showSuccess && <div className="bg-green-500 bg-opacity-20 border border-green-500 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-green-500" />
            <span className="text-green-400">分享成功！</span>
          </div>
        </div>}

      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white flex items-center">
          <Share2 className="w-8 h-8 mr-3 text-orange-500" />
          分享故事
        </h1>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="border-slate-600 text-slate-300">
            查看故事
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600">
            继续编辑
          </Button>
        </div>
      </div>

      {/* 标签导航 */}
      <div className="flex space-x-1 bg-slate-800 rounded-lg p-1">
        {['share', 'history', 'stats', 'custom'].map(tab => <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${activeTab === tab ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}>
            {tab === 'share' ? '分享' : tab === 'history' ? '历史' : tab === 'stats' ? '统计' : '自定义'}
          </button>)}
      </div>

      {/* 故事信息 */}
      <ShareStoryInfo storyData={storyData} />

      {/* 分享统计 */}
      <ShareStats shareStats={shareStats} shareHistory={shareHistory} />

      {/* 标签内容 */}
      {activeTab === 'share' && <ShareSocialPlatforms shareUrl={shareUrl} shareTitle={shareTitle} shareDescription={shareDescription} onShareSuccess={handleShareSuccess} onShareHistoryUpdate={handleShareHistoryUpdate} />}
      
      {activeTab === 'history' && <ShareHistory shareHistory={shareHistory} onShareHistoryUpdate={handleShareHistoryUpdate} onDeleteShare={handleDeleteShare} />}
      
      {activeTab === 'stats' && <ShareStats shareStats={shareStats} shareHistory={shareHistory} />}
      
      {activeTab === 'custom' && <ShareCustomOptions shareUrl={shareUrl} shareTitle={shareTitle} shareDescription={shareDescription} onCustomShare={handleCustomShare} />}

      {/* 快速操作 */}
      <div className="bg-slate-800 border-slate-700 rounded-lg p-6">
        <h3 className="text-white font-medium mb-4">快速操作</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="outline" className="border-slate-600 text-slate-300 p-4 h-auto flex flex-col items-center space-y-2">
            <Share2 className="w-6 h-6" />
            <span>批量分享</span>
          </Button>
          <Button variant="outline" className="border-slate-600 text-slate-300 p-4 h-auto flex flex-col items-center space-y-2">
            <ArrowRight className="w-6 h-6" />
            <span>分享链接</span>
          </Button>
          <Button variant="outline" className="border-slate-600 text-slate-300 p-4 h-auto flex flex-col items-center space-y-2">
            <Check className="w-6 h-6" />
            <span>分享设置</span>
          </Button>
        </div>
      </div>
    </div>;
}