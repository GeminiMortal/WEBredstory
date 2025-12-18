// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Eye, Save, Upload as UploadIcon, Check } from 'lucide-react';

export function StorySettings({
  formData,
  setFormData,
  isSaving,
  isPublishing,
  onPreview,
  onSaveDraft,
  onPublish,
  isEdit = false
}) {
  return <div className="space-y-6">
      {/* 发布设置 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle>发布设置</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">阅读时间</label>
            <Select value={formData.readTime} onValueChange={value => setFormData(prev => ({
            ...prev,
            readTime: value
          }))}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1分钟阅读">1分钟阅读</SelectItem>
                <SelectItem value="3分钟阅读">3分钟阅读</SelectItem>
                <SelectItem value="5分钟阅读">5分钟阅读</SelectItem>
                <SelectItem value="10分钟阅读">10分钟阅读</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {isEdit && <div>
              <label className="block text-sm font-medium mb-2">状态</label>
              <Select value={formData.status} onValueChange={value => setFormData(prev => ({
            ...prev,
            status: value
          }))}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">草稿</SelectItem>
                  <SelectItem value="published">已发布</SelectItem>
                </SelectContent>
              </Select>
            </div>}

          <div className="pt-4 border-t border-slate-700">
            <div className="text-sm text-slate-400 space-y-2">
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-2 text-green-400" />
                支持 Markdown 格式
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-2 text-green-400" />
                自动保存草稿
              </div>
              <div className="flex items-center">
                <Check className="w-4 h-4 mr-2 text-green-400" />
                {isEdit ? '发布后可编辑' : '支持图片替换'}
              </div>
              {isEdit && <div className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-green-400" />
                  保留原始图片
                </div>}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 操作按钮 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4 space-y-3">
          <Button onClick={onPreview} variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
            <Eye className="w-4 h-4 mr-2" />
            预览故事
          </Button>
          <Button onClick={onSaveDraft} disabled={isSaving} variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? '保存中...' : isEdit ? '保存更改' : '保存草稿'}
          </Button>
          <Button onClick={onPublish} disabled={isPublishing} className="w-full bg-orange-500 hover:bg-orange-600">
            <UploadIcon className="w-4 h-4 mr-2" />
            {isPublishing ? '发布中...' : isEdit ? '发布更新' : '发布故事'}
          </Button>
        </CardContent>
      </Card>
    </div>;
}