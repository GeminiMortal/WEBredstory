// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Button, Input, Switch } from '@/components/ui';
// @ts-ignore;
import { Clock, Users, Globe, MessageCircle, Share2, Eye, Calendar, AlertCircle, Zap, Target, BarChart3, Lock, Unlock, MapPin, Languages, Bell, Shield, Database, Smartphone, Monitor, Tablet } from 'lucide-react';

export function PublishSettings({
  settings,
  onSettingsChange,
  onProgress
}) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showSEO, setShowSEO] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [progress, setProgress] = useState(0);

  // 更新进度
  React.useEffect(() => {
    const calculateProgress = () => {
      let completed = 0;
      const total = 8; // 基础设置项数量

      if (settings.status) completed++;
      if (settings.visibility) completed++;
      if (settings.allowComments !== undefined) completed++;
      if (settings.allowShare !== undefined) completed++;
      if (settings.status !== 'scheduled' || settings.scheduledTime) completed++;
      if (settings.readTime) completed++;
      if (settings.language) completed++;
      if (settings.region) completed++;
      const progressValue = Math.round(completed / total * 100);
      setProgress(progressValue);
      onProgress && onProgress(progressValue);
    };
    calculateProgress();
  }, [settings, onProgress]);
  const handleSettingChange = (key, value) => {
    onSettingsChange(prev => ({
      ...prev,
      [key]: value
    }));
  };
  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 30);
    return now.toISOString().slice(0, 16);
  };
  return <div className="space-y-6">
      {/* 基础发布设置 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Zap className="w-5 h-5 mr-2 text-orange-500" />
            基础发布设置
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">发布状态</label>
            <Select value={settings.status} onValueChange={value => handleSettingChange('status', value)}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">草稿</SelectItem>
                <SelectItem value="published">立即发布</SelectItem>
                <SelectItem value="scheduled">定时发布</SelectItem>
                <SelectItem value="private">私密发布</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-400 mt-1">
              {settings.status === 'draft' ? '保存为草稿，暂不公开发布' : settings.status === 'published' ? '立即发布到公开页面' : settings.status === 'scheduled' ? '在指定时间自动发布' : '仅自己可见的私密发布'}
            </p>
          </div>
          
          {settings.status === 'scheduled' && <div>
              <label className="block text-sm font-medium mb-2">
                <Calendar className="w-4 h-4 inline mr-2" />
                发布时间
              </label>
              <input type="datetime-local" value={settings.scheduledTime} onChange={e => handleSettingChange('scheduledTime', e.target.value)} min={getMinDateTime()} className="w-full bg-slate-700 text-white border-slate-600 rounded px-3 py-2" />
              <p className="text-xs text-slate-400 mt-1">最早可设置30分钟后发布</p>
            </div>}

          <div>
            <label className="block text-sm font-medium mb-2">阅读时间</label>
            <Select value={settings.readTime || '1分钟阅读'} onValueChange={value => handleSettingChange('readTime', value)}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1分钟阅读">1分钟阅读</SelectItem>
                <SelectItem value="3分钟阅读">3分钟阅读</SelectItem>
                <SelectItem value="5分钟阅读">5分钟阅读</SelectItem>
                <SelectItem value="10分钟阅读">10分钟阅读</SelectItem>
                <SelectItem value="15分钟阅读">15分钟阅读</SelectItem>
                <SelectItem value="30分钟阅读">30分钟阅读</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">内容语言</label>
            <Select value={settings.language || 'zh-CN'} onValueChange={value => handleSettingChange('language', value)}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="zh-CN">中文（简体）</SelectItem>
                <SelectItem value="zh-TW">中文（繁体）</SelectItem>
                <SelectItem value="en-US">English</SelectItem>
                <SelectItem value="ja-JP">日本語</SelectItem>
                <SelectItem value="ko-KR">한국어</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">目标地区</label>
            <Select value={settings.region || 'global'} onValueChange={value => handleSettingChange('region', value)}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="global">全球</SelectItem>
                <SelectItem value="cn">中国大陆</SelectItem>
                <SelectItem value="hk">香港</SelectItem>
                <SelectItem value="tw">台湾</SelectItem>
                <SelectItem value="us">美国</SelectItem>
                <SelectItem value="eu">欧洲</SelectItem>
                <SelectItem value="jp">日本</SelectItem>
                <SelectItem value="kr">韩国</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 可见性设置 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg flex items-center">
            <Eye className="w-5 h-5 mr-2 text-blue-500" />
            可见性设置
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">谁可以查看</label>
            <Select value={settings.visibility} onValueChange={value => handleSettingChange('visibility', value)}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">
                  <div className="flex items-center">
                    <Globe className="w-4 h-4 mr-2" />
                    所有人
                  </div>
                </SelectItem>
                <SelectItem value="registered">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    注册用户
                  </div>
                </SelectItem>
                <SelectItem value="followers">
                  <div className="flex items-center">
                    <Target className="w-4 h-4 mr-2" />
                    关注者
                  </div>
                </SelectItem>
                <SelectItem value="private">
                  <div className="flex items-center">
                    <Lock className="w-4 h-4 mr-2" />
                    仅自己
                  </div>
                </SelectItem>
                <SelectItem value="custom">
                  <div className="flex items-center">
                    <Shield className="w-4 h-4 mr-2" />
                    自定义
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-slate-400 mt-1">
              {settings.visibility === 'public' ? '所有访问者都可以查看此故事' : settings.visibility === 'registered' ? '只有注册用户可以查看此故事' : settings.visibility === 'followers' ? '只有关注您的用户可以查看此故事' : settings.visibility === 'private' ? '只有您可以查看此故事' : '自定义访问权限'}
            </p>
          </div>

          {settings.visibility === 'custom' && <div>
              <label className="block text-sm font-medium mb-2">自定义权限</label>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <span className="text-sm text-white">允许特定用户</span>
                  <input type="text" placeholder="输入用户名，用逗号分隔" className="bg-slate-600 text-white border-slate-500 rounded px-3 py-1 text-sm" />
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <span className="text-sm text-white">需要密码访问</span>
                  <Switch checked={settings.passwordProtected} onCheckedChange={checked => handleSettingChange('passwordProtected', checked)} />
                </div>
                {settings.passwordProtected && <input type="password" placeholder="设置访问密码" className="w-full bg-slate-600 text-white border-slate-500 rounded px-3 py-2" />}
              </div>
            </div>}
        </CardContent>
      </Card>

      {/* 互动设置 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg">互动设置</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
            <div className="flex items-center">
              <MessageCircle className="w-4 h-4 mr-2 text-slate-400" />
              <div>
                <span className="text-sm text-white">允许评论</span>
                <p className="text-xs text-slate-400">读者可以对故事进行评论</p>
              </div>
            </div>
            <Switch checked={settings.allowComments} onCheckedChange={checked => handleSettingChange('allowComments', checked)} />
          </div>
          
          <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
            <div className="flex items-center">
              <Share2 className="w-4 h-4 mr-2 text-slate-400" />
              <div>
                <span className="text-sm text-white">允许分享</span>
                <p className="text-xs text-slate-400">读者可以分享故事到社交媒体</p>
              </div>
            </div>
            <Switch checked={settings.allowShare} onCheckedChange={checked => handleSettingChange('allowShare', checked)} />
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
            <div className="flex items-center">
              <Bell className="w-4 h-4 mr-2 text-slate-400" />
              <div>
                <span className="text-sm text-white">接收通知</span>
                <p className="text-xs text-slate-400">新评论和互动时通知作者</p>
              </div>
            </div>
            <Switch checked={settings.notifications} onCheckedChange={checked => handleSettingChange('notifications', checked)} />
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
            <div className="flex items-center">
              <BarChart3 className="w-4 h-4 mr-2 text-slate-400" />
              <div>
                <span className="text-sm text-white">显示统计</span>
                <p className="text-xs text-slate-400">向读者显示阅读量和点赞数</p>
              </div>
            </div>
            <Switch checked={settings.showStats} onCheckedChange={checked => handleSettingChange('showStats', checked)} />
          </div>
        </CardContent>
      </Card>

      {/* SEO设置 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg flex items-center justify-between">
            <div className="flex items-center">
              <Target className="w-5 h-5 mr-2 text-green-500" />
              SEO设置
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowSEO(!showSEO)} className="text-slate-400 hover:text-white">
              {showSEO ? '收起' : '展开'}
            </Button>
          </CardTitle>
        </CardHeader>
        {showSEO && <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">SEO标题</label>
              <Input value={settings.seoTitle || ''} onChange={e => handleSettingChange('seoTitle', e.target.value)} placeholder="留空则使用故事标题" className="bg-slate-700 text-white border-slate-600" />
              <p className="text-xs text-slate-400 mt-1">用于搜索引擎优化，建议不超过60字符</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">SEO描述</label>
              <textarea value={settings.seoDescription || ''} onChange={e => handleSettingChange('seoDescription', e.target.value)} placeholder="留空则使用故事摘要" rows={3} className="w-full bg-slate-700 text-white border-slate-600 rounded px-3 py-2" />
              <p className="text-xs text-slate-400 mt-1">用于搜索引擎优化，建议不超过160字符</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">关键词</label>
              <Input value={settings.keywords || ''} onChange={e => handleSettingChange('keywords', e.target.value)} placeholder="输入关键词，用逗号分隔" className="bg-slate-700 text-white border-slate-600" />
              <p className="text-xs text-slate-400 mt-1">有助于搜索引擎识别内容主题</p>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
              <div className="flex items-center">
                <Database className="w-4 h-4 mr-2 text-slate-400" />
                <div>
                  <span className="text-sm text-white">包含在站点地图</span>
                  <p className="text-xs text-slate-400">提交到搜索引擎索引</p>
                </div>
              </div>
              <Switch checked={settings.inSitemap} onCheckedChange={checked => handleSettingChange('inSitemap', checked)} />
            </div>
          </CardContent>}
      </Card>

      {/* 高级设置 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-lg flex items-center justify-between">
            <div className="flex items-center">
              <Shield className="w-5 h-5 mr-2 text-purple-500" />
              高级设置
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowAdvanced(!showAdvanced)} className="text-slate-400 hover:text-white">
              {showAdvanced ? '收起' : '展开'}
            </Button>
          </CardTitle>
        </CardHeader>
        {showAdvanced && <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">设备适配</label>
              <div className="grid grid-cols-3 gap-3">
                <div className="flex items-center justify-center p-3 bg-slate-700 rounded-lg">
                  <Smartphone className="w-5 h-5 text-slate-400 mr-2" />
                  <span className="text-sm text-white">手机</span>
                </div>
                <div className="flex items-center justify-center p-3 bg-slate-700 rounded-lg">
                  <Tablet className="w-5 h-5 text-slate-400 mr-2" />
                  <span className="text-sm text-white">平板</span>
                </div>
                <div className="flex items-center justify-center p-3 bg-slate-700 rounded-lg">
                  <Monitor className="w-5 h-5 text-slate-400 mr-2" />
                  <span className="text-sm text-white">桌面</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
              <div className="flex items-center">
                <Lock className="w-4 h-4 mr-2 text-slate-400" />
                <div>
                  <span className="text-sm text-white">内容加密</span>
                  <p className="text-xs text-slate-400">对内容进行加密保护</p>
                </div>
              </div>
              <Switch checked={settings.encrypted} onCheckedChange={checked => handleSettingChange('encrypted', checked)} />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2 text-slate-400" />
                <div>
                  <span className="text-sm text-white">自动归档</span>
                  <p className="text-xs text-slate-400">发布后自动归档</p>
                </div>
              </div>
              <Switch checked={settings.autoArchive} onCheckedChange={checked => handleSettingChange('autoArchive', checked)} />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">归档时间</label>
              <Select value={settings.archiveTime || 'never'} onValueChange={value => handleSettingChange('archiveTime', value)}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never">永不归档</SelectItem>
                  <SelectItem value="1week">1周后</SelectItem>
                  <SelectItem value="1month">1个月后</SelectItem>
                  <SelectItem value="3months">3个月后</SelectItem>
                  <SelectItem value="6months">6个月后</SelectItem>
                  <SelectItem value="1year">1年后</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>}
      </Card>

      {/* 发布提醒 */}
      {settings.status === 'scheduled' && <div className="bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5" />
            <div>
              <h4 className="font-medium text-white mb-1">定时发布提醒</h4>
              <p className="text-sm text-slate-300">
                故事将在指定时间自动发布，发布前您仍然可以编辑或取消发布。
              </p>
            </div>
          </div>
        </div>}

      {/* 设置完成度 */}
      <div className="bg-slate-700 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white font-medium">设置完成度</span>
          <span className="text-sm text-orange-500">{progress}%</span>
        </div>
        <div className="w-full bg-slate-600 rounded-full h-2">
          <div className="bg-orange-500 h-2 rounded-full transition-all duration-300" style={{
          width: `${progress}%`
        }} />
        </div>
        <p className="text-xs text-slate-400 mt-2">
          {progress === 100 ? '所有设置已完成，可以继续下一步' : '请完善发布设置以获得最佳效果'}
        </p>
      </div>
    </div>;
}