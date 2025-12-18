// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Calendar } from 'lucide-react';

// @ts-ignore;
import { PreviewControls } from './PreviewControls';
// @ts-ignore;
import { ContentChecklist } from './ContentChecklist';
// @ts-ignore;
import { StoryPreview } from './StoryPreview';
// @ts-ignore;
import { PreviewTips } from './PreviewTips';
export function PublishPreview({
  formData,
  settings,
  onProgress
}) {
  const [previewMode, setPreviewMode] = useState('desktop');
  const [showTips, setShowTips] = useState(true);
  return <div className="space-y-6">
      {/* 预览控制栏 */}
      <PreviewControls settings={settings} previewMode={previewMode} onPreviewModeChange={setPreviewMode} />

      {/* 发布信息 */}
      <div className="text-sm text-slate-400">
        {settings.status === 'scheduled' && settings.scheduledTime && <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            发布时间: {new Date(settings.scheduledTime).toLocaleString('zh-CN')}
          </span>}
      </div>

      {/* 内容检查清单 */}
      <ContentChecklist formData={formData} onProgress={onProgress} showTips={showTips} onToggleTips={() => setShowTips(!showTips)} />

      {/* 预览提示 */}
      {showTips && <PreviewTips />}

      {/* 故事预览 */}
      <StoryPreview formData={formData} settings={settings} previewMode={previewMode} />
    </div>;
}