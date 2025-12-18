// @ts-ignore;
import React, { useState, useCallback } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { Check, ChevronRight, ChevronLeft, FileText, Image, Settings, Eye, Upload, Clock, Users, Globe } from 'lucide-react';

// @ts-ignore;
import { StoryForm } from './StoryForm';
// @ts-ignore;
import { PublishSettings } from './PublishSettings';
// @ts-ignore;
import { PublishPreview } from './PublishPreview';
// @ts-ignore;
import { PublishSuccess } from './PublishSuccess';
export function PublishWizard({
  initialData,
  onComplete,
  onCancel
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    tags: '',
    readTime: '1分钟阅读',
    coverImage: null,
    ...initialData
  });
  const [publishSettings, setPublishSettings] = useState({
    status: 'draft',
    publishTime: 'immediate',
    scheduledTime: '',
    visibility: 'public',
    allowComments: true,
    allowShare: true,
    ...initialData
  });
  const [isPublishing, setIsPublishing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [publishResult, setPublishResult] = useState(null);
  const steps = [{
    id: 1,
    title: '基本信息',
    description: '填写故事标题、内容和分类',
    icon: FileText
  }, {
    id: 2,
    title: '封面图片',
    description: '上传故事封面图片',
    icon: Image
  }, {
    id: 3,
    title: '发布设置',
    description: '设置发布选项和权限',
    icon: Settings
  }, {
    id: 4,
    title: '预览确认',
    description: '预览故事并确认发布',
    icon: Eye
  }];
  const isStepValid = useCallback(() => {
    // 安全检查，确保所有属性都有值
    const safeFormData = {
      title: formData?.title || '',
      content: formData?.content || '',
      category: formData?.category || '',
      tags: formData?.tags || '',
      coverImage: formData?.coverImage || null
    };
    switch (currentStep) {
      case 1:
        return safeFormData.title.trim().length > 0 && safeFormData.content.trim().length > 0 && safeFormData.category.trim().length > 0;
      case 2:
        return safeFormData.coverImage !== null;
      case 3:
        return true;
      case 4:
        return true;
      default:
        return false;
    }
  }, [currentStep, formData]);
  const handleNext = useCallback(() => {
    if (isStepValid()) {
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    }
  }, [isStepValid, currentStep, steps.length]);
  const handlePrevious = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep]);
  const handleStepClick = useCallback(stepId => {
    if (isStepValid() || stepId < currentStep) {
      setCurrentStep(stepId);
    }
  }, [isStepValid, currentStep]);
  const handleComplete = useCallback(async () => {
    setIsPublishing(true);
    try {
      const result = await onComplete({
        ...formData,
        ...publishSettings
      });
      setPublishResult(result);
      setShowSuccess(true);
    } catch (error) {
      console.error('发布失败:', error);
      alert('发布失败，请重试');
    } finally {
      setIsPublishing(false);
    }
  }, [formData, publishSettings, onComplete]);
  const handleSaveDraft = useCallback(async () => {
    setIsPublishing(true);
    try {
      const result = await onComplete({
        ...formData,
        ...publishSettings,
        status: 'draft'
      });
      setPublishResult(result);
      setShowSuccess(true);
    } catch (error) {
      console.error('保存草稿失败:', error);
      alert('保存草稿失败，请重试');
    } finally {
      setIsPublishing(false);
    }
  }, [formData, publishSettings, onComplete]);
  const handleShareStory = useCallback(() => {
    if (publishResult?.id) {
      window.open(`/share?id=${publishResult.id}`, '_blank');
    }
  }, [publishResult]);
  const handleViewStory = useCallback(() => {
    if (publishResult?.id) {
      window.open(`/story-detail?id=${publishResult.id}`, '_blank');
    }
  }, [publishResult]);
  const handleContinueEditing = useCallback(() => {
    if (publishResult?.id) {
      window.location.href = `/edit?id=${publishResult.id}`;
    }
  }, [publishResult]);
  if (showSuccess) {
    return <PublishSuccess result={publishResult} onShare={handleShareStory} onView={handleViewStory} onContinueEditing={handleContinueEditing} onNewStory={() => {
      setShowSuccess(false);
      setCurrentStep(1);
      setFormData({
        title: '',
        content: '',
        category: '',
        tags: '',
        readTime: '1分钟阅读',
        coverImage: null
      });
      setPublishSettings({
        status: 'draft',
        publishTime: 'immediate',
        scheduledTime: '',
        visibility: 'public',
        allowComments: true,
        allowShare: true
      });
    }} />;
  }
  return <div className="max-w-4xl mx-auto">
      {/* 步骤指示器 */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          return <div key={step.id} className="flex items-center flex-1">
              <button onClick={() => handleStepClick(step.id)} className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${isActive ? 'border-orange-500 bg-orange-500 text-white' : isCompleted ? 'border-green-500 bg-green-500 text-white' : 'border-slate-600 text-slate-400 hover:border-slate-500'}`} disabled={!isStepValid() && step.id > currentStep}>
                {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </button>
              <div className="ml-3 flex-1">
                <div className={`text-sm font-medium ${isActive ? 'text-white' : isCompleted ? 'text-green-500' : 'text-slate-400'}`}>
                  {step.title}
                </div>
                <div className="text-xs text-slate-500">{step.description}</div>
              </div>
              {index < steps.length - 1 && <div className={`flex-1 h-0.5 mx-4 ${isCompleted ? 'bg-green-500' : 'bg-slate-600'}`} />}
            </div>;
        })}
        </div>
      </div>

      {/* 步骤内容 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center">
            {React.createElement(steps[currentStep - 1].icon, {
            className: "w-5 h-5 mr-2 text-orange-500"
          })}
            {steps[currentStep - 1].title}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {currentStep === 1 && <StoryForm formData={formData} setFormData={setFormData} coverImage={formData.coverImage} setCoverImage={image => setFormData(prev => ({
          ...prev,
          coverImage: image
        }))} imagePreview={formData.coverImage ? URL.createObjectURL(formData.coverImage) : ''} setImagePreview={() => {}} errors={{}} setErrors={() => {}} />}
          
          {currentStep === 2 && <div className="text-center py-12">
              <Image className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">封面图片已设置</h3>
              <p className="text-slate-400 mb-6">您可以在基本信息步骤中修改封面图片</p>
              {formData.coverImage && <img src={URL.createObjectURL(formData.coverImage)} alt="封面预览" className="w-64 h-48 object-cover rounded-lg mx-auto" />}
            </div>}
          
          {currentStep === 3 && <PublishSettings settings={publishSettings} onSettingsChange={setPublishSettings} />}
          
          {currentStep === 4 && <PublishPreview formData={formData} settings={publishSettings} />}
        </CardContent>
      </Card>

      {/* 操作按钮 */}
      <div className="flex justify-between items-center mt-6">
        <div className="flex space-x-3">
          <Button variant="outline" onClick={onCancel} className="border-slate-600 text-slate-300">
            取消
          </Button>
          {currentStep > 1 && <Button variant="outline" onClick={handlePrevious} className="border-slate-600 text-slate-300">
            <ChevronLeft className="w-4 h-4 mr-2" />
            上一步
          </Button>}
          {currentStep === 4 && <Button variant="outline" onClick={handleSaveDraft} disabled={isPublishing} className="border-slate-600 text-slate-300">
            <Clock className="w-4 h-4 mr-2" />
            保存草稿
          </Button>}
        </div>
        
        <div className="flex space-x-3">
          {currentStep < steps.length ? <Button onClick={handleNext} disabled={!isStepValid()} className="bg-orange-500 hover:bg-orange-600">
            下一步
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button> : <Button onClick={handleComplete} disabled={isPublishing} className="bg-green-500 hover:bg-green-600">
            {isPublishing ? '发布中...' : <>
                <Upload className="w-4 h-4 mr-2" />
                {publishSettings.status === 'draft' ? '保存草稿' : '发布故事'}
              </>}
          </Button>}
        </div>
      </div>
    </div>;
}