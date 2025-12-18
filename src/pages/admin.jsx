// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Search, Home, Settings, Plus, Book, Edit, TrendingUp, Users, BarChart3, Eye, Heart, Clock, User, Filter, Folder } from 'lucide-react';

// @ts-ignore;
import { AdminStats } from '@/components/AdminStats';
// @ts-ignore;
import { StoryCard } from '@/components/StoryCard';
export default function Admin(props) {
  const {
    $w
  } = props;
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // 模拟统计数据
  const stats = [{
    title: "已发布故事",
    value: "31",
    icon: Book,
    color: "bg-blue-500"
  }, {
    title: "草稿数量",
    value: "31",
    icon: Edit,
    color: "bg-yellow-500"
  }, {
    title: "总阅读量",
    value: "4",
    icon: Eye,
    color: "bg-green-500"
  }, {
    title: "总点赞数",
    value: "1",
    icon: TrendingUp,
    color: "bg-red-500"
  }];
  const stories = [{
    id: 1,
    title: "八女投江",
    author: "251203131",
    readTime: "1分钟阅读",
    date: "11月24日",
    excerpt: "1938年，东北抗日联军的八位女战士随部队西征，途中遭遇日伪军突袭。为掩护大部队和群众转移，她们主动吸引...",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=250&fit=crop",
    status: "published"
  }, {
    id: 2,
    title: "欧阳海舍身救列车",
    author: "251203130",
    readTime: "1分钟阅读",
    date: "11月24日",
    excerpt: "1963年，欧阳海所在部队野营训练时，一列火车疾驰而来，军马受惊闯入铁道。危急时刻他奋不顾身冲上前，拼...",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop",
    status: "published"
  }, {
    id: 3,
    title: "小兵张嘎",
    author: "251203129",
    readTime: "1分钟阅读",
    date: "11月24日",
    excerpt: "抗日战争时期，白洋淀少年张嘎的奶奶为掩护八路军被鬼子杀害，侦察连长钟亮被捕。他立志报仇并投身游击队，...",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop",
    status: "published"
  }, {
    id: 4,
    title: "赵一曼宁死不屈",
    author: "251203128",
    readTime: "1分钟阅读",
    date: "11月24日",
    excerpt: "赵一曼1926年入党，九一八事变后赴东北领导抗日斗争。1935年她为掩护部队突围重伤被俘，日军用烙铁烙皮肉等...",
    image: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?w=400&h=250&fit=crop",
    status: "published"
  }];
  const handleSearch = () => {
    // 实现搜索逻辑
  };
  const handleStoryClick = storyId => {
    $w.utils.navigateTo({
      pageId: 'story-detail',
      params: {
        id: storyId
      }
    });
  };
  const handleEditStory = storyId => {
    $w.utils.navigateTo({
      pageId: 'edit',
      params: {
        id: storyId
      }
    });
  };
  const handlePreviewStory = storyId => {
    $w.utils.navigateTo({
      pageId: 'story-detail',
      params: {
        id: storyId
      }
    });
  };
  const handleNewStory = () => {
    $w.utils.navigateTo({
      pageId: 'upload'
    });
  };
  const filteredStories = stories.filter(story => {
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) || story.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || story.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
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
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'home'
          })} className="nav-item flex items-center px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 w-full text-left">
              <Home className="w-5 h-5 mr-3" />
              主页
            </button>
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'files'
          })} className="nav-item flex items-center px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 w-full text-left">
              <Folder className="w-5 h-5 mr-3" />
              文件管理
            </button>
            <button className="nav-item flex items-center px-4 py-3 rounded-lg bg-orange-500 text-white w-full text-left">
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
          <h1 className="text-2xl font-bold text-orange-500">管理后台</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Input type="text" placeholder="搜索故事..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSearch()} className="bg-slate-700 text-white px-4 py-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <Search className="absolute right-3 top-2.5 text-slate-400 w-5 h-5" />
            </div>
            <Button onClick={handleNewStory} className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              新建故事
            </Button>
          </div>
        </header>
        
        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          {/* 顶部横幅 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-12 mb-6 rounded-lg text-center">
            <h2 className="text-5xl font-bold text-orange-500 mb-4">管理后台</h2>
            <p className="text-xl text-slate-300">管理您的红色故事内容，查看统计数据</p>
          </div>
          
          {/* 统计数据卡片 */}
          <AdminStats stats={stats} />
          
          {/* 搜索和筛选 */}
          <Card className="bg-slate-800 border-slate-700 mb-6">
            <CardContent className="p-4 flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative flex-1">
                <Input type="text" placeholder="搜索故事标题或内容..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="bg-slate-700 text-white px-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-500" />
                <Search className="absolute right-3 top-2.5 text-slate-400 w-5 h-5" />
              </div>
              <div className="flex items-center">
                <Filter className="w-4 h-4 mr-2 text-slate-400" />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="bg-slate-700 text-white border-slate-600">
                    <SelectValue placeholder="所有状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">所有状态</SelectItem>
                    <SelectItem value="published">已发布</SelectItem>
                    <SelectItem value="draft">草稿</SelectItem>
                    <SelectItem value="pending">待审核</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
          {/* 已发布故事列表 */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold flex items-center">
                <Book className="w-5 h-5 mr-2 text-orange-500" />
                已发布故事 ({filteredStories.length})
              </h2>
              <Button onClick={handleNewStory} className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                新建故事
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredStories.map(story => <StoryCard key={story.id} story={story} onEdit={handleEditStory} onView={handleStoryClick} onPreview={handlePreviewStory} />)}
            </div>
          </div>
        </main>
      </div>
    </div>;
}