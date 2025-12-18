// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { Home, Settings, Upload, ArrowLeft } from 'lucide-react';

// @ts-ignore;
import { Navigation } from '@/components/Navigation';
// @ts-ignore;
import { PublishWizard } from '@/components/PublishWizard';
export default function UploadStory(props) {
  const {
    $w
  } = props;
  const [showWizard, setShowWizard] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  const handlePublishComplete = async data => {
    setIsPublishing(true);
    try {
      // 模拟发布过程
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 保存到本地存储
      const stories = JSON.parse(localStorage.getItem('stories') || '[]');
      const newStory = {
        id: Date.now(),
        ...data,
        author: $w.auth.currentUser?.name || '匿名',
        createdAt: new Date().toISOString(),
        status: data.status || 'draft'
      };
      stories.push(newStory);
      localStorage.setItem('stories', JSON.stringify(stories));
      alert('故事发布成功！');
      $w.utils.navigateTo({
        pageId: 'admin'
      });
    } catch (error) {
      alert('发布失败，请重试');
    } finally {
      setIsPublishing(false);
    }
  };
  const handleCancel = () => {
    $w.utils.navigateTo({
      pageId: 'admin'
    });
  };
  return <div className="min-h-screen bg-slate-900 text-white flex">
      <Navigation currentPage="upload" $w={$w} />
      
      <div className="flex-1 flex flex-col">
        {/* 顶部导航栏 */}
        <header className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
          <div className="flex items-center space-x-4">
            <Button onClick={() => $w.utils.navigateTo({
            pageId: 'admin'
          })} variant="ghost" size="sm" className="text-slate-300 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回
            </Button>
            <h1 className="text-2xl font-bold text-orange-500">创建故事</h1>
          </div>
          <div className="flex items-center space-x-4">
            {isPublishing && <div className="flex items-center text-orange-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-500 mr-2"></div>
                发布中...
              </div>}
          </div>
        </header>

        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          {showWizard && <PublishWizard initialData={{}} onComplete={handlePublishComplete} onCancel={handleCancel} />}
        </main>
      </div>
    </div>;
}