// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, Button } from '@/components/ui';
// @ts-ignore;
import { Check, AlertCircle } from 'lucide-react';

export function ContentChecklist({
  formData,
  onProgress,
  showTips,
  onToggleTips
}) {
  const [checklist, setChecklist] = React.useState({
    title: false,
    content: false,
    coverImage: false,
    category: false,
    tags: false
  });
  const [progress, setProgress] = React.useState(0);

  // 更新检查清单和进度
  React.useEffect(() => {
    const newChecklist = {
      title: !!formData.title?.trim(),
      content: !!formData.content?.trim(),
      coverImage: !!formData.coverImage,
      category: !!formData.category,
      tags: !!formData.tags?.trim()
    };
    setChecklist(newChecklist);
    const completedCount = Object.values(newChecklist).filter(Boolean).length;
    const totalCount = Object.keys(newChecklist).length;
    const progressValue = Math.round(completedCount / totalCount * 100);
    setProgress(progressValue);
    onProgress && onProgress(progressValue);
  }, [formData, onProgress]);
  const getChecklistText = key => {
    switch (key) {
      case 'title':
        return '标题已填写';
      case 'content':
        return '内容已填写';
      case 'coverImage':
        return '封面图片已上传';
      case 'category':
        return '分类已选择';
      case 'tags':
        return '标签已添加';
      default:
        return '';
    }
  };
  return <Card className="bg-slate-800 border-slate-700">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium flex items-center">
            <Check className="w-4 h-4 mr-2 text-green-500" />
            内容检查清单
          </h3>
          <Button variant="ghost" size="sm" onClick={onToggleTips} className="text-slate-400 hover:text-white">
            {showTips ? '隐藏' : '显示'}提示
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          {Object.entries(checklist).map(([key, checked]) => <div key={key} className="flex items-center space-x-2">
              <div className={`w-4 h-4 rounded-full border-2 ${checked ? 'bg-green-500 border-green-500' : 'border-slate-600'}`}>
                {checked && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className={`text-sm ${checked ? 'text-white' : 'text-slate-400'}`}>
                {getChecklistText(key)}
              </span>
            </div>)}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-white">完成度</span>
          <span className="text-sm text-orange-500">{progress}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2 mt-2">
          <div className="bg-orange-500 h-2 rounded-full transition-all duration-300" style={{
          width: `${progress}%`
        }} />
        </div>
      </CardContent>
    </Card>;
}