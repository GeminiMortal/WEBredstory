// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { Home, Settings, ArrowLeft, User, Book, Eye, Heart, Clock, Check, Calendar } from 'lucide-react';

// @ts-ignore;
import { StorySidebar } from '@/components/StorySidebar';
export default function StoryDetail(props) {
  const {
    $w
  } = props;
  const [story, setStory] = useState(null);

  // 模拟故事数据
  const storiesData = {
    1: {
      id: 1,
      title: "八女投江",
      author: "251203131",
      date: "2025年11月24日 21:15",
      readTime: "1分钟阅读",
      views: 0,
      likes: 0,
      status: "published",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=400&fit=crop",
      content: "1938年，东北抗日联军的八位女战士随部队西征，途中遭遇日伪军突袭。为掩护大部队和群众转移，她们主动吸引敌人火力，战至弹尽粮绝。面对逼降的敌人，她们毅然跳入冰冷的乌斯浑河，集体壮烈殉国，用生命彰显了民族气节。这八位女战士分别是：指导员冷云，班长胡秀芝、杨贵珍，战士郭桂琴、黄桂清、王惠民、李凤善（朝鲜族）和安顺福（朝鲜族）。她们中年龄最大的23岁，最小的仅13岁。"
    },
    2: {
      id: 2,
      title: "欧阳海舍身救列车",
      author: "251203130",
      date: "2025年11月24日 21:15",
      readTime: "1分钟阅读",
      views: 0,
      likes: 0,
      status: "published",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
      content: "1963年11月18日，欧阳海所在部队进行野营拉练训练。当部队行至衡山车站附近时，一列满载旅客的282次列车从广州方向疾驰而来。此时，部队的一匹军马受惊挣脱缰绳，窜上铁道。列车距离军马仅有几十米，眼看就要发生车毁人亡的重大事故。在这千钧一发之际，欧阳海奋不顾身地冲上铁道，用尽全力将惊马推出轨道。列车和旅客得救了，但欧阳海却被列车撞成重伤，经抢救无效壮烈牺牲，年仅23岁。"
    },
    3: {
      id: 3,
      title: "小兵张嘎",
      author: "251203129",
      date: "2025年11月24日 21:15",
      readTime: "1分钟阅读",
      views: 0,
      likes: 0,
      status: "published",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=400&fit=crop",
      content: "抗日战争时期，白洋淀少年张嘎的奶奶为掩护八路军被鬼子杀害，侦察连长钟亮也被敌人抓走。张嘎怀着为奶奶报仇和救出老钟叔的愿望，参加了八路军。在部队的培养教育下，张嘎逐渐成长为一名合格的八路军战士。他机智勇敢，多次完成重要任务，最终配合部队消灭了敌人，救出了老钟叔，为奶奶报了仇。这个故事展现了抗日战争时期少年儿童在党的教育下茁壮成长的历程。"
    }
  };
  useEffect(() => {
    const storyId = $w.page.dataset.params.id;
    if (storyId && storiesData[storyId]) {
      setStory(storiesData[storyId]);
    }
  }, [$w.page.dataset.params]);
  const handleBackToHome = () => {
    $w.utils.navigateTo({
      pageId: 'home'
    });
  };
  const handleBackToAdmin = () => {
    $w.utils.navigateTo({
      pageId: 'admin'
    });
  };
  if (!story) {
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="text-center">
          <Book className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h2 className="text-xl font-medium text-white mb-2">故事不存在</h2>
          <p className="text-slate-400 mb-4">请检查链接是否正确</p>
          <Button onClick={handleBackToHome}>
            返回首页
          </Button>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-slate-900 text-white flex">
      {/* 左侧导航栏 */}
      <div className="w-64 bg-slate-800 flex flex-col h-screen">
        {/* Logo */}
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold text-orange-500">红色故事</h1>
        </div>
        
        {/* 导航菜单 */}
        <div className="flex-1 p-4">
          <nav className="space-y-2">
            <button onClick={handleBackToHome} className="nav-item flex items-center px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 w-full text-left">
              <Home className="w-5 h-5 mr-3" />
              主页
            </button>
            <button onClick={handleBackToAdmin} className="nav-item flex items-center px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 w-full text-left">
              <Settings className="w-5 h-5 mr-3" />
              管理
            </button>
          </nav>
        </div>
        
        {/* 侧边栏收起按钮 */}
        <div className="p-4 border-t border-slate-700">
          <button className="bg-slate-700 hover:bg-slate-600 p-2 rounded-full">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
        
        {/* 页脚 */}
        <div className="p-4 border-t border-slate-700 text-xs text-slate-400">
          © sut-code2501
        </div>
      </div>
      
      {/* 主内容区 */}
      <div className="flex-1 flex flex-col">
        {/* 顶部导航栏 */}
        <header className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
          <div className="flex items-center space-x-4">
            <button onClick={handleBackToHome} className="text-slate-300 hover:text-white flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回
            </button>
            <h1 className="text-xl font-bold">{story.title}</h1>
            <span className="text-green-400">
              <Check className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-400">ID: story_17...</span>
            <span className="bg-green-500 text-white px-2 py-1 rounded text-xs">已发布</span>
          </div>
        </header>
        
        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 主要内容区域 */}
            <div className="lg:col-span-2">
              {/* 故事标题 */}
              <Card className="bg-slate-800 border-slate-700 mb-6">
                <CardHeader>
                  <h1 className="text-3xl font-bold mb-4">{story.title}</h1>
                  <div className="flex items-center space-x-4 text-sm text-slate-400 mb-4">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {story.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {story.date}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {story.readTime}
                    </span>
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {story.views}次阅读
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <img src={story.image} alt={story.title} className="w-full h-64 object-cover rounded-lg mb-4" />
                  <div className="bg-slate-700 rounded-lg p-4">
                    <p className="text-slate-300 leading-relaxed">
                      {story.content}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* 侧边栏 */}
            <div className="lg:col-span-1">
              <StorySidebar story={story} />
            </div>
          </div>
        </main>
      </div>
    </div>;
}