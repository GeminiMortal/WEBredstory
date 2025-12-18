// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { User, Calendar, Clock, Globe, Heart, Bookmark, MessageCircle, Share2, Eye, TrendingUp } from 'lucide-react';

export function StoryPreview({
  formData,
  settings,
  previewMode
}) {
  const getPreviewWidth = () => {
    switch (previewMode) {
      case 'mobile':
        return 'max-w-sm';
      case 'tablet':
        return 'max-w-2xl';
      case 'desktop':
        return 'max-w-4xl';
      default:
        return 'max-w-4xl';
    }
  };
  const getFontSize = () => {
    switch (previewMode) {
      case 'mobile':
        return {
          title: 'text-2xl',
          content: 'text-sm',
          meta: 'text-xs'
        };
      case 'tablet':
        return {
          title: 'text-3xl',
          content: 'text-base',
          meta: 'text-sm'
        };
      case 'desktop':
        return {
          title: 'text-4xl',
          content: 'text-base',
          meta: 'text-sm'
        };
      default:
        return {
          title: 'text-4xl',
          content: 'text-base',
          meta: 'text-sm'
        };
    }
  };
  const getPadding = () => {
    switch (previewMode) {
      case 'mobile':
        return 'p-4';
      case 'tablet':
        return 'p-6';
      case 'desktop':
        return 'p-8';
      default:
        return 'p-8';
    }
  };
  const getCoverHeight = () => {
    switch (previewMode) {
      case 'mobile':
        return 'h-48';
      case 'tablet':
        return 'h-64';
      case 'desktop':
        return 'h-80';
      default:
        return 'h-80';
    }
  };
  const getLanguageText = () => {
    switch (settings.language) {
      case 'zh-CN':
        return '中文';
      case 'zh-TW':
        return '中文（繁体）';
      case 'en-US':
        return 'English';
      case 'ja-JP':
        return '日本語';
      case 'ko-KR':
        return '한국어';
      default:
        return '中文';
    }
  };
  const fontSizes = getFontSize();
  return <div className={`mx-auto ${getPreviewWidth()}`}>
      <Card className="bg-slate-700 border-slate-600">
        <CardContent className="p-0">
          <div className={`${getPadding()}`}>
            {/* 封面图片 */}
            {formData.coverImage && <img src={URL.createObjectURL(formData.coverImage)} alt="封面" className={`w-full object-cover rounded-lg mb-6 ${getCoverHeight()}`} />}
            
            {/* 标题 */}
            <h1 className={`font-bold text-white mb-4 ${fontSizes.title}`}>
              {formData.title || '故事标题'}
            </h1>
            
            {/* 元信息 */}
            <div className={`flex items-center space-x-4 text-slate-400 mb-6 ${previewMode === 'mobile' ? 'flex-wrap' : ''} ${fontSizes.meta}`}>
              <span className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                作者
              </span>
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {new Date().toLocaleDateString('zh-CN')}
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {settings.readTime || '1分钟阅读'}
              </span>
              <span className="flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                {getLanguageText()}
              </span>
            </div>
            
            {/* 内容 */}
            <div className="prose prose-invert max-w-none">
              <div className={`text-slate-300 leading-relaxed ${fontSizes.content}`} dangerouslySetInnerHTML={{
              __html: formData.content || '<p>故事内容预览...</p>'
            }} />
            </div>
            
            {/* 互动选项 */}
            <div className={`mt-6 pt-6 border-t border-slate-600 ${fontSizes.meta}`}>
              <div className="flex items-center justify-between text-slate-400 mb-4">
                <div className="flex items-center space-x-4">
                  {settings.allowComments && <span className="flex items-center">
                      <MessageCircle className="w-4 h-4 mr-1" />
                      评论
                    </span>}
                  {settings.allowShare && <span className="flex items-center">
                      <Share2 className="w-4 h-4 mr-1" />
                      分享
                    </span>}
                  {settings.showStats && <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      阅读
                    </span>}
                </div>
                <div className="flex items-center space-x-4">
                  <span className="flex items-center">
                    <Heart className="w-4 h-4 mr-1" />
                    喜欢
                  </span>
                  <span className="flex items-center">
                    <Bookmark className="w-4 h-4 mr-1" />
                    收藏
                  </span>
                </div>
              </div>
              
              {/* 标签 */}
              {formData.tags && <div className="flex flex-wrap gap-2">
                  {formData.tags.split(',').map((tag, index) => <span key={index} className="px-2 py-1 bg-slate-600 text-slate-300 text-xs rounded">
                      {tag.trim()}
                    </span>)}
                </div>}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>;
}