// @ts-ignore;
import React, { useRef } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Upload as UploadIcon, X, FileText, Image as ImageIcon, AlertCircle, Check } from 'lucide-react';

// @ts-ignore;
import { RichTextEditor } from '@/components/RichTextEditor';
export function StoryForm({
  formData,
  setFormData,
  coverImage,
  setCoverImage,
  imagePreview,
  setImagePreview,
  errors,
  setErrors,
  isEdit = false,
  restoreOriginalImage
}) {
  const fileInputRef = useRef(null);
  const categories = [{
    value: 'hero',
    label: '革命英雄'
  }, {
    value: 'event',
    label: '历史事件'
  }, {
    value: 'spirit',
    label: '革命精神'
  }, {
    value: 'culture',
    label: '红色文化'
  }];
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // 清除对应字段的错误
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };
  const handleImageUpload = event => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image: '图片大小不能超过5MB'
        }));
        return;
      }
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          image: '请上传图片文件'
        }));
        return;
      }
      setCoverImage(file);
      const reader = new FileReader();
      reader.onload = e => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
      setErrors(prev => ({
        ...prev,
        image: ''
      }));
    }
  };
  const handleDragOver = e => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const event = {
        target: {
          files: [files[0]]
        }
      };
      handleImageUpload(event);
    }
  };
  const removeImage = () => {
    setCoverImage(null);
    setImagePreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  return <div className="lg:col-span-2 space-y-6">
      {/* 基本信息 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2 text-orange-500" />
            基本信息
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">故事标题 *</label>
            <Input type="text" placeholder="请输入故事标题" value={formData.title} onChange={e => handleInputChange('title', e.target.value)} className="bg-slate-700 text-white border-slate-600 focus:border-orange-500" />
            {errors.title && <div className="flex items-center mt-1 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.title}
              </div>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">故事分类 *</label>
            <Select value={formData.category} onValueChange={value => handleInputChange('category', value)}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                <SelectValue placeholder="请选择分类" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>)}
              </SelectContent>
            </Select>
            {errors.category && <div className="flex items-center mt-1 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.category}
              </div>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">故事内容 *</label>
            <RichTextEditor value={formData.content} onChange={value => handleInputChange('content', value)} placeholder="请输入故事内容，支持富文本编辑和媒体文件插入..." />
            {errors.content && <div className="flex items-center mt-1 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.content}
              </div>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">标签</label>
            <Input type="text" placeholder="请输入标签，用逗号分隔" value={formData.tags} onChange={e => handleInputChange('tags', e.target.value)} className="bg-slate-700 text-white border-slate-600 focus:border-orange-500" />
          </div>
        </CardContent>
      </Card>

      {/* 封面图片上传 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            <ImageIcon className="w-5 h-5 mr-2 text-orange-500" />
            封面图片 {isEdit ? '' : '*'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {imagePreview ? <div className="relative">
              <img src={imagePreview} alt="封面预览" className="w-full h-64 object-cover rounded-lg" />
              <div className="absolute top-2 right-2 flex space-x-1">
                {isEdit && coverImage && <Button onClick={restoreOriginalImage} variant="outline" size="sm" className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
                    恢复原图
                  </Button>}
                <Button onClick={removeImage} variant="outline" size="sm" className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div> : <div onDragOver={handleDragOver} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-orange-500 transition-colors">
              <UploadIcon className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-300 mb-2">点击或拖拽图片到此处上传</p>
              <p className="text-slate-500 text-sm">支持 JPG、PNG 格式，最大 5MB</p>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </div>}
          {errors.image && <div className="flex items-center mt-2 text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.image}
            </div>}
        </CardContent>
      </Card>
    </div>;
}