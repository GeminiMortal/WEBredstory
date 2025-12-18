// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, Button } from '@/components/ui';
// @ts-ignore;
import { Globe, Users, Target, Lock, Eye, Smartphone, Monitor, Tablet } from 'lucide-react';

export function PreviewControls({
  settings,
  previewMode,
  onPreviewModeChange
}) {
  const getStatusBadge = () => {
    switch (settings.status) {
      case 'draft':
        return <span className="px-2 py-1 bg-yellow-500 text-white text-xs rounded">草稿</span>;
      case 'published':
        return <span className="px-2 py-1 bg-green-500 text-white text-xs rounded">已发布</span>;
      case 'scheduled':
        return <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded">定时发布</span>;
      case 'private':
        return <span className="px-2 py-1 bg-purple-500 text-white text-xs rounded">私密</span>;
      default:
        return null;
    }
  };
  const getVisibilityIcon = () => {
    switch (settings.visibility) {
      case 'public':
        return <Globe className="w-4 h-4 text-green-500" />;
      case 'registered':
        return <Users className="w-4 h-4 text-blue-500" />;
      case 'followers':
        return <Target className="w-4 h-4 text-orange-500" />;
      case 'private':
        return <Lock className="w-4 h-4 text-red-500" />;
      default:
        return <Eye className="w-4 h-4 text-slate-500" />;
    }
  };
  const getVisibilityText = () => {
    switch (settings.visibility) {
      case 'public':
        return '公开';
      case 'registered':
        return '注册用户';
      case 'followers':
        return '关注者';
      case 'private':
        return '私人';
      default:
        return '自定义';
    }
  };
  return <Card className="bg-slate-800 border-slate-700">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {getStatusBadge()}
            <div className="flex items-center space-x-2">
              {getVisibilityIcon()}
              <span className="text-sm text-slate-400">{getVisibilityText()}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-400">预览模式:</span>
            <div className="flex space-x-1">
              {['mobile', 'tablet', 'desktop'].map(mode => {
              const Icon = mode === 'mobile' ? Smartphone : mode === 'tablet' ? Tablet : Monitor;
              return <Button key={mode} size="sm" onClick={() => onPreviewModeChange(mode)} variant={previewMode === mode ? 'default' : 'outline'} className={previewMode === mode ? 'bg-orange-500' : 'border-slate-600 text-slate-300'}>
                  <Icon className="w-4 h-4" />
                </Button>;
            })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>;
}