// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { Home, Settings, Upload, ArrowLeft, AlertCircle, Eye, Save } from 'lucide-react';

// @ts-ignore;
import { Navigation } from '@/components/Navigation';
// @ts-ignore;
import { PublishWizard } from '@/components/PublishWizard';
export default function Edit(props) {
  const {
    $w
  } = props;
  const [storyId, setStoryId] = useState(null);
  const [initialData, setInitialData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  useEffect(() => {
    const id = $w.page.dataset.params.id;
    if (id) {
      setStoryId(id);
      loadStoryData(id);
    } else {
      setIsLoading(false);
    }
  }, [$w.page.dataset.params]);
  const loadStoryData = async storyId => {
    try {
      // 从本地存储加载故事数据
      const stories = JSON.parse(localStorage.getItem('stories') || '[]');
      const story = stories.find(s => s.id == storyId);
      if (story) {
        setInitialData(story);
      } else {
        // 模拟数据
        const mockStory = {
          id: storyId,
          title: "八女投江",
          content: "1938年，东北抗日联军的八位女战士随部队西征，途中遭遇日伪军突袭。为掩护大部队和群众转移，她们主动吸引敌人火力，战至弹尽粮绝。面对逼降的敌人，她们毅然跳入冰冷的乌斯浑河，集体壮烈殉国，用生命彰显了民族气节。",
          category: "hero",
          tags: "抗日,女英雄,牺牲",
          readTime: "1分钟阅读",
          status: "published",
          coverImage: null
        };
        setInitialData(mockStory);
      }
    } catch (error) {
      console.error('加载故事失败:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const handlePublishComplete = async data => {
    setIsPublishing(true);
    try {
      // 模拟更新过程
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 更新本地存储
      const stories = JSON.parse(localStorage.getItem('stories') || '[]');
      const storyIndex = stories.findIndex(s => s.id == storyId);
      if (storyIndex !== -1) {
        stories[storyIndex] = {
          ...stories[storyIndex],
          ...data,
          updatedAt: new Date().toISOString()
        };
        localStorage.setItem('stories', JSON.stringify(stories));
      }
      alert('故事更新成功！');
      $w.utils.navigateTo({
        pageId: 'admin'
      });
    } catch (error) {
      alert('更新失败，请重试');
    } finally {
      setIsPublishing(false);
    }
  };
  const handleCancel = () => {
    $w.utils.navigateTo({
      pageId: 'admin'
    });
  };
  if (isLoading) {
    return <div className="min-h-screen bg-slate-900 text-white flex">
        <Navigation currentPage="edit" $w={$w} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p>加载中...</p>
          </div>
        </div>
      </div>;
  }
  if (!storyId) {
    return <div className="min-h-screen bg-slate-900 text-white flex">
        <Navigation currentPage="edit" $w={$w} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-xl font-medium text-white mb-2">故事不存在</h2>
            <p className="text-slate-400 mb-4">请检查链接是否正确</p>
            <Button onClick={() => $w.utils.navigateTo({
            pageId: 'admin'
          })}>
              返回管理后台
            </Button>
          </div>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-slate-900 text-white flex">
      <Navigation currentPage="edit" $w={$w} />
      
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
            <h1 className="text-2xl font-bold text-orange-500">编辑故事</h1>
            {initialData && <span className={`px-2 py-1 rounded text-xs ${initialData.status === 'published' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                {initialData.status === 'published' ? '已发布' : '草稿'}
              </span>}
          </div>
          <div className="flex items-center space-x-4">
            {isPublishing && <div className="flex items-center text-orange-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-500 mr-2"></div>
                更新中...
              </div>}
          </div>
        </header>

        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          {initialData && <PublishWizard initialData={initialData} onComplete={handlePublishComplete} onCancel={handleCancel} />}
        </main>
      </div>
    </div>;
}