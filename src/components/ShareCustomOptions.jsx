// @ts-ignore;
import React, { useState, useCallback } from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle, Button, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch } from '@/components/ui';
// @ts-ignore;
import { Settings, Download, Image, Link, Calendar, Clock, Globe, Users, Lock, Eye, Zap, Target, BarChart3, Plus, X, MessageCircle } from 'lucide-react';

export function ShareCustomOptions({
  shareUrl,
  shareTitle,
  shareDescription,
  onCustomShare
}) {
  const [customOptions, setCustomOptions] = useState({
    customUrl: '',
    customTitle: '',
    customDescription: '',
    customImage: null,
    expirationDate: '',
    password: '',
    allowComments: true,
    allowDownload: true,
    trackClicks: true,
    customDomain: '',
    utmSource: '',
    utmMedium: '',
    utmCampaign: ''
  });
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showUtm, setShowUtm] = useState(false);
  const handleOptionChange = useCallback((key, value) => {
    setCustomOptions(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);
  const handleGenerateCustomUrl = useCallback(() => {
    const baseUrl = customOptions.customDomain || 'https://share.example.com';
    const randomId = Math.random().toString(36).substring(7);
    const customUrl = `${baseUrl}/${randomId}`;
    handleOptionChange('customUrl', customUrl);
  }, [customOptions.customDomain, handleOptionChange]);
  const handleApplyCustomOptions = useCallback(() => {
    onCustomShare && onCustomShare(customOptions);
  }, [customOptions, onCustomShare]);
  const handleResetOptions = useCallback(() => {
    setCustomOptions({
      customUrl: '',
      customTitle: '',
      customDescription: '',
      customImage: null,
      expirationDate: '',
      password: '',
      allowComments: true,
      allowDownload: true,
      trackClicks: true,
      customDomain: '',
      utmSource: '',
      utmMedium: '',
      utmCampaign: ''
    });
  }, []);
  const getMinDateTime = useCallback(() => {
    const now = new Date();
    now.setHours(now.getHours() + 1);
    return now.toISOString().slice(0, 16);
  }, []);
  return <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center">
            <Settings className="w-5 h-5 mr-2 text-purple-500" />
            自定义分享选项
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={() => setShowUtm(!showUtm)} className="text-slate-400 hover:text-white">
              UTM参数
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setShowAdvanced(!showAdvanced)} className="text-slate-400 hover:text-white">
              {showAdvanced ? '收起' : '展开'}高级
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 基础自定义选项 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">自定义标题</label>
            <Input value={customOptions.customTitle} onChange={e => handleOptionChange('customTitle', e.target.value)} placeholder="留空使用原标题" className="bg-slate-700 text-white border-slate-600" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">自定义描述</label>
            <Input value={customOptions.customDescription} onChange={e => handleOptionChange('customDescription', e.target.value)} placeholder="留空使用原描述" className="bg-slate-700 text-white border-slate-600" />
          </div>
        </div>

        {/* 自定义URL */}
        <div>
          <label className="block text-sm font-medium mb-2">自定义分享链接</label>
          <div className="flex items-center space-x-2">
            <Input value={customOptions.customUrl} onChange={e => handleOptionChange('customUrl', e.target.value)} placeholder="生成自定义链接" className="bg-slate-700 text-white border-slate-600 flex-1" />
            <Button onClick={handleGenerateCustomUrl} variant="outline" className="border-slate-600 text-slate-300">
              <Plus className="w-4 h-4 mr-2" />
              生成
            </Button>
          </div>
          <p className="text-xs text-slate-400 mt-1">生成简短的自定义分享链接</p>
        </div>

        {/* UTM参数 */}
        {showUtm && <div className="bg-slate-700 rounded-lg p-4">
            <h4 className="text-white font-medium mb-3">UTM参数设置</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">UTM Source</label>
                <Input value={customOptions.utmSource} onChange={e => handleOptionChange('utmSource', e.target.value)} placeholder="来源" className="bg-slate-600 text-white border-slate-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">UTM Medium</label>
                <Input value={customOptions.utmMedium} onChange={e => handleOptionChange('utmMedium', e.target.value)} placeholder="媒介" className="bg-slate-600 text-white border-slate-500" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">UTM Campaign</label>
                <Input value={customOptions.utmCampaign} onChange={e => handleOptionChange('utmCampaign', e.target.value)} placeholder="活动" className="bg-slate-600 text-white border-slate-500" />
              </div>
            </div>
          </div>}

        {/* 高级选项 */}
        {showAdvanced && <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">过期时间</label>
                <input type="datetime-local" value={customOptions.expirationDate} onChange={e => handleOptionChange('expirationDate', e.target.value)} min={getMinDateTime()} className="w-full bg-slate-700 text-white border-slate-600 rounded px-3 py-2" />
                <p className="text-xs text-slate-400 mt-1">设置链接过期时间</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">访问密码</label>
                <Input type="password" value={customOptions.password} onChange={e => handleOptionChange('password', e.target.value)} placeholder="设置访问密码" className="bg-slate-700 text-white border-slate-600" />
                <p className="text-xs text-slate-400 mt-1">留空则无需密码</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">自定义域名</label>
                <Input value={customOptions.customDomain} onChange={e => handleOptionChange('customDomain', e.target.value)} placeholder="https://yourdomain.com" className="bg-slate-700 text-white border-slate-600" />
                <p className="text-xs text-slate-400 mt-1">使用自定义域名生成链接</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">自定义图片</label>
                <div className="flex items-center space-x-2">
                  <Input type="file" accept="image/*" onChange={e => handleOptionChange('customImage', e.target.files[0])} className="bg-slate-700 text-white border-slate-600 flex-1" />
                  {customOptions.customImage && <Button size="sm" variant="ghost" onClick={() => handleOptionChange('customImage', null)} className="text-slate-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </Button>}
                </div>
                <p className="text-xs text-slate-400 mt-1">自定义分享图片</p>
              </div>
            </div>

            {/* 权限设置 */}
            <div className="space-y-3">
              <h4 className="text-white font-medium">权限设置</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div className="flex items-center">
                    <MessageCircle className="w-4 h-4 mr-2 text-slate-400" />
                    <span className="text-sm text-white">允许评论</span>
                  </div>
                  <Switch checked={customOptions.allowComments} onCheckedChange={checked => handleOptionChange('allowComments', checked)} />
                </div>
                
                <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div className="flex items-center">
                    <Download className="w-4 h-4 mr-2 text-slate-400" />
                    <span className="text-sm text-white">允许下载</span>
                  </div>
                  <Switch checked={customOptions.allowDownload} onCheckedChange={checked => handleOptionChange('allowDownload', checked)} />
                </div>
                
                <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <div className="flex items-center">
                    <BarChart3 className="w-4 h-4 mr-2 text-slate-400" />
                    <span className="text-sm text-white">跟踪点击</span>
                  </div>
                  <Switch checked={customOptions.trackClicks} onCheckedChange={checked => handleOptionChange('trackClicks', checked)} />
                </div>
              </div>
            </div>
          </div>}

        {/* 操作按钮 */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700">
          <Button variant="outline" onClick={handleResetOptions} className="border-slate-600 text-slate-300">
            <X className="w-4 h-4 mr-2" />
            重置选项
          </Button>
          <Button onClick={handleApplyCustomOptions} className="bg-purple-500 hover:bg-purple-600">
            <Zap className="w-4 h-4 mr-2" />
            应用自定义选项
          </Button>
        </div>
      </CardContent>
    </Card>;
}