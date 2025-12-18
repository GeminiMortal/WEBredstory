// @ts-ignore;
import React, { useState, useCallback } from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle, Button, Input } from '@/components/ui';
// @ts-ignore;
import { Share2, Facebook, Twitter, Linkedin, Instagram, MessageCircle, Link, Copy, Check, Plus, Settings } from 'lucide-react';

export function ShareSocialPlatforms({
  shareUrl,
  shareTitle,
  shareDescription,
  onShareSuccess,
  onShareHistoryUpdate
}) {
  const [customMessage, setCustomMessage] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [showCustomMessage, setShowCustomMessage] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const socialPlatforms = [{
    name: 'Facebook',
    icon: Facebook,
    color: 'bg-blue-600 hover:bg-blue-700',
    shareUrl: 'https://www.facebook.com/sharer/sharer.php?u=',
    params: {
      u: 'url'
    }
  }, {
    name: 'Twitter',
    icon: Twitter,
    color: 'bg-sky-500 hover:bg-sky-600',
    shareUrl: 'https://twitter.com/intent/tweet?',
    params: {
      text: 'title',
      url: 'url'
    }
  }, {
    name: 'LinkedIn',
    icon: Linkedin,
    color: 'bg-blue-700 hover:bg-blue-800',
    shareUrl: 'https://www.linkedin.com/sharing/share-offsite/?url=',
    params: {
      url: 'url'
    }
  }, {
    name: 'Instagram',
    icon: Instagram,
    color: 'bg-pink-600 hover:bg-pink-700',
    shareUrl: '#',
    params: {},
    note: '需要手动分享'
  }];
  const handleSocialShare = useCallback(platform => {
    const platformData = socialPlatforms.find(p => p.name.toLowerCase() === platform);
    if (!platformData) return;
    if (platform === 'instagram') {
      alert('请打开 Instagram 应用手动分享');
      return;
    }
    let shareUrl = platformData.shareUrl;
    const params = new URLSearchParams();
    if (platformData.params.text) {
      params.append('text', customMessage || shareTitle);
    }
    if (platformData.params.url) {
      params.append('url', shareUrl);
    }
    if (params.toString()) {
      shareUrl += params.toString();
    }
    window.open(shareUrl, '_blank', 'width=600,height=400');

    // 更新分享历史
    const newShare = {
      id: Date.now(),
      platform: platform,
      url: shareUrl,
      message: customMessage || shareTitle,
      timestamp: new Date().toISOString(),
      clicks: 0,
      likes: 0,
      comments: 0
    };
    onShareHistoryUpdate && onShareHistoryUpdate(newShare);
    onShareSuccess && onShareSuccess();
  }, [customMessage, shareTitle, shareUrl, onShareHistoryUpdate, onShareSuccess]);
  const handleCopyLink = useCallback(() => {
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);

    // 添加到分享历史
    const newShare = {
      id: Date.now(),
      platform: 'direct',
      url: shareUrl,
      message: '复制链接分享',
      timestamp: new Date().toISOString(),
      clicks: 0,
      likes: 0,
      comments: 0
    };
    onShareHistoryUpdate && onShareHistoryUpdate(newShare);
    onShareSuccess && onShareSuccess();
  }, [shareUrl, onShareHistoryUpdate, onShareSuccess]);
  const handleBatchShare = useCallback(() => {
    selectedPlatforms.forEach((platform, index) => {
      setTimeout(() => {
        handleSocialShare(platform);
      }, index * 500);
    });
    setSelectedPlatforms([]);
  }, [selectedPlatforms, handleSocialShare]);
  const togglePlatformSelection = useCallback(platform => {
    setSelectedPlatforms(prev => prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]);
  }, []);
  return <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Share2 className="w-5 h-5 mr-2 text-orange-500" />
            社交媒体分享
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={() => setShowCustomMessage(!showCustomMessage)} className="text-slate-400 hover:text-white">
              <MessageCircle className="w-4 h-4 mr-1" />
              自定义消息
            </Button>
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 自定义分享消息 */}
        {showCustomMessage && <div className="bg-slate-700 rounded-lg p-4">
            <label className="block text-sm font-medium mb-2">自定义分享消息</label>
            <Input value={customMessage} onChange={e => setCustomMessage(e.target.value)} placeholder="输入自定义分享消息..." className="bg-slate-600 text-white border-slate-500" />
            <p className="text-xs text-slate-400 mt-1">自定义消息将替换默认的分享内容</p>
          </div>}

        {/* 社交媒体平台 */}
        <div>
          <h4 className="text-white font-medium mb-4">选择分享平台</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {socialPlatforms.map((platform, index) => {
            const Icon = platform.icon;
            const isSelected = selectedPlatforms.includes(platform.name.toLowerCase());
            return <div key={index} className="relative">
                  <Button onClick={() => handleSocialShare(platform.name.toLowerCase())} className={`${platform.color} text-white p-4 w-full flex flex-col items-center space-y-2`}>
                    <Icon className="w-6 h-6" />
                    <span className="text-sm">{platform.name}</span>
                  </Button>
                  <button onClick={() => togglePlatformSelection(platform.name.toLowerCase())} className={`absolute top-2 right-2 w-6 h-6 rounded-full border-2 ${isSelected ? 'bg-orange-500 border-orange-500' : 'bg-slate-700 border-slate-600'}`}>
                    {isSelected && <span className="text-white text-xs">✓</span>}
                  </button>
                </div>;
          })}
          </div>
        </div>

        {/* 批量分享 */}
        {selectedPlatforms.length > 0 && <div className="bg-orange-500 bg-opacity-20 border border-orange-500 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-white font-medium">批量分享</h4>
                <p className="text-sm text-slate-300">已选择 {selectedPlatforms.length} 个平台</p>
              </div>
              <Button onClick={handleBatchShare} className="bg-orange-500 hover:bg-orange-600">
                <Share2 className="w-4 h-4 mr-2" />
                批量分享
              </Button>
            </div>
          </div>}

        {/* 直接分享链接 */}
        <div className="bg-slate-700 rounded-lg p-4">
          <h4 className="text-white font-medium mb-3">直接分享链接</h4>
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <Input value={shareUrl} readOnly className="bg-slate-600 text-white border-slate-500" />
            </div>
            <Button onClick={handleCopyLink} variant="outline" className="border-slate-600 text-slate-300">
              {copiedLink ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copiedLink ? '已复制' : '复制链接'}
            </Button>
          </div>
          <p className="text-xs text-slate-400 mt-2">复制链接直接分享给朋友或在其他平台使用</p>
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
      </CardContent>
    </Card>;
}