// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui';
// @ts-ignore;
import { CheckCircle, Share2, Eye, Edit, Plus, ExternalLink, Copy, Facebook, Twitter, Linkedin, Instagram, MessageCircle, Heart, Bookmark, TrendingUp, Calendar, Clock, Globe, Users, BarChart3, Download, RefreshCw, Star, ArrowRight } from 'lucide-react';

export function PublishSuccess({
  result,
  onShare,
  onView,
  onContinueEditing,
  onNewStory
}) {
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareStats, setShareStats] = useState({
    facebook: 0,
    twitter: 0,
    linkedin: 0,
    instagram: 0
  });
  const storyUrl = result?.url || 'https://example.com/story/' + result?.id;
  const storyTitle = result?.title || '新故事';
  const handleCopyLink = () => {
    navigator.clipboard.writeText(storyUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };
  const handleSocialShare = platform => {
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(storyUrl)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(storyTitle)}&url=${encodeURIComponent(storyUrl)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(storyUrl)}`,
      instagram: '#' // Instagram doesn't support direct URL sharing
    };
    if (platform === 'instagram') {
      alert('请打开 Instagram 应用手动分享');
    } else {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }

    // 更新分享统计
    setShareStats(prev => ({
      ...prev,
      [platform]: prev[platform] + 1
    }));
  };
  const socialPlatforms = [{
    name: 'Facebook',
    icon: Facebook,
    color: 'bg-blue-600 hover:bg-blue-700'
  }, {
    name: 'Twitter',
    icon: Twitter,
    color: 'bg-sky-500 hover:bg-sky-600'
  }, {
    name: 'LinkedIn',
    icon: Linkedin,
    color: 'bg-blue-700 hover:bg-blue-800'
  }, {
    name: 'Instagram',
    icon: Instagram,
    color: 'bg-pink-600 hover:bg-pink-700'
  }];
  const quickActions = [{
    icon: Eye,
    label: '查看故事',
    description: '查看发布后的故事效果',
    action: () => onView && onView(result?.id),
    color: 'bg-green-500 hover:bg-green-600'
  }, {
    icon: Edit,
    label: '继续编辑',
    description: '修改故事内容',
    action: () => onContinueEditing && onContinueEditing(result?.id),
    color: 'bg-blue-500 hover:bg-blue-600'
  }, {
    icon: Plus,
    label: '创建新故事',
    description: '开始创作新的故事',
    action: () => onNewStory && onNewStory(),
    color: 'bg-orange-500 hover:bg-orange-600'
  }, {
    icon: BarChart3,
    label: '查看统计',
    description: '查看故事数据统计',
    action: () => window.open('/analytics/' + result?.id, '_blank'),
    color: 'bg-purple-500 hover:bg-purple-600'
  }];
  return <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* 成功提示 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-8 text-center">
          <div className="w-20 h-20 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-4">发布成功！</h1>
          <p className="text-slate-300 text-lg mb-6">
            您的故事 "{storyTitle}" 已成功发布
          </p>
          
          <div className="flex items-center justify-center space-x-4 text-sm text-slate-400 mb-8">
            <span className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              发布时间: {new Date().toLocaleString('zh-CN')}
            </span>
            <span className="flex items-center">
              <Globe className="w-4 h-4 mr-1" />
              状态: 已发布
            </span>
          </div>

          {/* 故事链接 */}
          <div className="bg-slate-700 rounded-lg p-4 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-400 mb-1">故事链接</p>
                <p className="text-white text-sm truncate">{storyUrl}</p>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <Button size="sm" onClick={handleCopyLink} variant="outline" className="border-slate-600 text-slate-300">
                  <Copy className="w-4 h-4 mr-2" />
                  {copiedLink ? '已复制' : '复制链接'}
                </Button>
                <Button size="sm" onClick={() => window.open(storyUrl, '_blank')} variant="outline" className="border-slate-600 text-slate-300">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  打开
                </Button>
              </div>
            </div>
          </div>

          {/* 快速操作 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
            const Icon = action.icon;
            return <Button key={index} onClick={action.action} className={`${action.color} text-white p-4 h-auto flex flex-col items-center space-y-2`}>
                  <Icon className="w-6 h-6" />
                  <span className="text-sm font-medium">{action.label}</span>
                </Button>;
          })}
          </div>
        </CardContent>
      </Card>

      {/* 分享选项 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Share2 className="w-5 h-5 mr-2 text-orange-500" />
              分享故事
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowShareOptions(!showShareOptions)} className="text-slate-400 hover:text-white">
              {showShareOptions ? '收起' : '展开'}
            </Button>
          </CardTitle>
        </CardHeader>
        {showShareOptions && <CardContent className="space-y-6">
            {/* 社交媒体分享 */}
            <div>
              <h4 className="text-white font-medium mb-4">分享到社交媒体</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {socialPlatforms.map((platform, index) => {
              const Icon = platform.icon;
              return <Button key={index} onClick={() => handleSocialShare(platform.name.toLowerCase())} className={`${platform.color} text-white p-4 flex flex-col items-center space-y-2`}>
                      <Icon className="w-6 h-6" />
                      <span className="text-sm">{platform.name}</span>
                      {shareStats[platform.name.toLowerCase()] > 0 && <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">
                          {shareStats[platform.name.toLowerCase()]}
                        </span>}
                    </Button>;
            })}
              </div>
            </div>

            {/* 分享统计 */}
            <div className="bg-slate-700 rounded-lg p-4">
              <h4 className="text-white font-medium mb-3">分享统计</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(shareStats).map(([platform, count]) => <div key={platform} className="text-center">
                    <p className="text-2xl font-bold text-white">{count}</p>
                    <p className="text-sm text-slate-400 capitalize">{platform}</p>
                  </div>)}
              </div>
            </div>

            {/* 分享建议 */}
            <div className="bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">分享建议</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>• 选择合适的发布时间，通常在工作日的上午或晚上效果更好</li>
                <li>• 添加相关的标签和话题标签，增加曝光度</li>
                <li>• 在分享时添加个人评论，吸引更多关注</li>
                <li>• 定期查看分享数据，优化分享策略</li>
              </ul>
            </div>
          </CardContent>}
      </Card>

      {/* 后续步骤 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <ArrowRight className="w-5 h-5 mr-2 text-blue-500" />
            后续步骤
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3 p-4 bg-slate-700 rounded-lg">
              <MessageCircle className="w-5 h-5 text-blue-500 mt-1" />
              <div>
                <h4 className="text-white font-medium mb-1">回复评论</h4>
                <p className="text-sm text-slate-400">及时回复读者的评论，增加互动和粘性</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-slate-700 rounded-lg">
              <BarChart3 className="w-5 h-5 text-green-500 mt-1" />
              <div>
                <h4 className="text-white font-medium mb-1">查看数据</h4>
                <p className="text-sm text-slate-400">定期查看阅读量、点赞数等数据指标</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-slate-700 rounded-lg">
              <RefreshCw className="w-5 h-5 text-orange-500 mt-1" />
              <div>
                <h4 className="text-white font-medium mb-1">更新内容</h4>
                <p className="text-sm text-slate-400">根据反馈和数据分析，适时更新和优化内容</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 p-4 bg-slate-700 rounded-lg">
              <Star className="w-5 h-5 text-yellow-500 mt-1" />
              <div>
                <h4 className="text-white font-medium mb-1">推广故事</h4>
                <p className="text-sm text-slate-400">通过多种渠道推广故事，扩大影响力</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 相关推荐 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-purple-500" />
            相关推荐
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-700 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">优化SEO</h4>
              <p className="text-sm text-slate-400 mb-3">学习如何优化故事的搜索引擎排名</p>
              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300">
                了解更多
              </Button>
            </div>
            
            <div className="bg-slate-700 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">社交媒体营销</h4>
              <p className="text-sm text-slate-400 mb-3">掌握社交媒体推广技巧和策略</p>
              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300">
                查看教程
              </Button>
            </div>
            
            <div className="bg-slate-700 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">内容创作指南</h4>
              <p className="text-sm text-slate-400 mb-3">提升内容质量和创作效率的方法</p>
              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300">
                阅读指南
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>;
}