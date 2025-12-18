// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Search, Filter, Grid, List, Calendar, User, Clock, Eye, Heart, Book, X } from 'lucide-react';

// @ts-ignore;
import { Navigation } from '@/components/Navigation';
// @ts-ignore;
import { StoryCard } from '@/components/StoryCard';
export default function SearchPage(props) {
  const {
    $w
  } = props;
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // 从URL参数获取搜索关键词
  useEffect(() => {
    const query = $w.page.dataset.params.q || '';
    if (query) {
      setSearchQuery(query);
      performSearch(query);
    }
    // 加载搜索历史
    const history = localStorage.getItem('searchHistory');
    if (history) {
      try {
        setSearchHistory(JSON.parse(history));
      } catch (error) {
        console.error('加载搜索历史失败:', error);
      }
    }
  }, [$w.page.dataset.params]);
  const categories = [{
    value: 'all',
    label: '全部分类'
  }, {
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
  const sortOptions = [{
    value: 'relevance',
    label: '相关度'
  }, {
    value: 'date',
    label: '发布时间'
  }, {
    value: 'views',
    label: '阅读量'
  }, {
    value: 'likes',
    label: '点赞数'
  }];
  // 模拟搜索数据
  const mockStories = [{
    id: 1,
    title: "八女投江",
    excerpt: "1938年，东北抗日联军的八位女战士随部队西征，途中遭遇日伪军突袭。为掩护大部队和群众转移，她们主动吸引...",
    author: "251203131",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 1250,
    likes: 89,
    category: "hero",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=250&fit=crop"
  }, {
    id: 2,
    title: "欧阳海舍身救列车",
    excerpt: "1963年，欧阳海所在部队野营训练时，一列火车疾驰而来，军马受惊闯入铁道。危急时刻他奋不顾身冲上前，拼...",
    author: "251203130",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 980,
    likes: 67,
    category: "hero",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop"
  }, {
    id: 3,
    title: "小兵张嘎",
    excerpt: "抗日战争时期，白洋淀少年张嘎的奶奶为掩护八路军被鬼子杀害，侦察连长钟亮被捕。他立志报仇并投身游击队，...",
    author: "251203129",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 1560,
    likes: 120,
    category: "hero",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop"
  }];
  const performSearch = async query => {
    if (!query.trim()) return;
    setIsLoading(true);
    try {
      // 模拟搜索延迟
      await new Promise(resolve => setTimeout(resolve, 800));

      // 模拟搜索结果
      const filtered = mockStories.filter(story => story.title.toLowerCase().includes(query.toLowerCase()) || story.excerpt.toLowerCase().includes(query.toLowerCase()) || story.author.toLowerCase().includes(query.toLowerCase()));
      setResults(filtered);

      // 添加到搜索历史
      if (query && !searchHistory.includes(query)) {
        const newHistory = [query, ...searchHistory.slice(0, 9)];
        setSearchHistory(newHistory);
        localStorage.setItem('searchHistory', JSON.stringify(newHistory));
      }
    } catch (error) {
      console.error('搜索失败:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleSearch = e => {
    e.preventDefault();
    if (searchQuery.trim()) {
      performSearch(searchQuery);
      // 更新URL
      $w.utils.navigateTo({
        pageId: 'search',
        params: {
          q: searchQuery
        }
      });
    }
  };
  const handleHistoryClick = query => {
    setSearchQuery(query);
    performSearch(query);
  };
  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory');
  };
  const handleStoryClick = storyId => {
    $w.utils.navigateTo({
      pageId: 'story-detail',
      params: {
        id: storyId
      }
    });
  };
  const filteredResults = results.filter(story => {
    if (categoryFilter === 'all') return true;
    return story.category === categoryFilter;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.date) - new Date(a.date);
      case 'views':
        return b.views - a.views;
      case 'likes':
        return b.likes - a.likes;
      default:
        return 0;
      // 相关度排序保持原顺序
    }
  });
  return <div className="min-h-screen bg-slate-900 text-white flex">
      <Navigation currentPage="search" $w={$w} />
      
      <div className="flex-1 flex flex-col">
        {/* 搜索头部 */}
        <header className="bg-slate-800 p-6 border-b border-slate-700">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input type="text" placeholder="搜索故事标题、内容或作者..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="bg-slate-700 text-white pl-12 pr-4 py-3 rounded-lg w-full text-lg focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-600" />
                <Button type="submit" disabled={isLoading} className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600">
                  {isLoading ? '搜索中...' : '搜索'}
                </Button>
              </div>
            </form>
            
            {/* 搜索筛选 */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-slate-400">排序:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map(option => <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex space-x-2 ml-auto">
                <Button variant={viewMode === 'grid' ? 'default' : 'outline'} size="sm" onClick={() => setViewMode('grid')} className={viewMode === 'grid' ? 'bg-orange-500' : 'border-slate-600 text-slate-300'}>
                  <Grid className="w-4 h-4" />
                </Button>
                <Button variant={viewMode === 'list' ? 'default' : 'outline'} size="sm" onClick={() => setViewMode('list')} className={viewMode === 'list' ? 'bg-orange-500' : 'border-slate-600 text-slate-300'}>
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {searchQuery && <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">
                  搜索结果: "{searchQuery}"
                </h2>
                <p className="text-slate-400">
                  找到 {filteredResults.length} 个相关故事
                </p>
              </div>}

            {/* 搜索历史 */}
            {!searchQuery && searchHistory.length > 0 && <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">搜索历史</h3>
                  <Button variant="ghost" size="sm" onClick={clearHistory} className="text-slate-400 hover:text-white">
                    <X className="w-4 h-4 mr-1" />
                    清除历史
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {searchHistory.map((query, index) => <button key={index} onClick={() => handleHistoryClick(query)} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-full text-sm text-slate-300 transition-colors">
                      {query}
                    </button>)}
                </div>
              </div>}

            {/* 搜索结果 */}
            {isLoading ? <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                <span className="ml-3 text-slate-400">搜索中...</span>
              </div> : filteredResults.length > 0 ? <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
                {filteredResults.map(story => <div key={story.id} onClick={() => handleStoryClick(story.id)}>
                    {viewMode === 'grid' ? <StoryCard story={story} onEdit={() => {}} onView={handleStoryClick} onPreview={() => {}} /> : <Card className="bg-slate-800 border-slate-700 hover:shadow-lg transition-all cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex space-x-4">
                            <img src={story.image} alt={story.title} className="w-24 h-16 object-cover rounded" />
                            <div className="flex-1 min-w-0">
                              <h3 className="text-white font-medium mb-1 truncate">{story.title}</h3>
                              <p className="text-slate-400 text-sm mb-2 line-clamp-2">{story.excerpt}</p>
                              <div className="flex items-center justify-between text-xs text-slate-500">
                                <span className="flex items-center">
                                  <User className="w-3 h-3 mr-1" />
                                  {story.author}
                                </span>
                                <span className="flex items-center">
                                  <Eye className="w-3 h-3 mr-1" />
                                  {story.views}
                                </span>
                                <span className="flex items-center">
                                  <Heart className="w-3 h-3 mr-1" />
                                  {story.likes}
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>}
                  </div>)}
              </div> : searchQuery ? <div className="text-center py-12">
                <Book className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-white mb-2">未找到相关故事</h3>
                <p className="text-slate-400 mb-6">请尝试其他关键词或调整筛选条件</p>
                <Button onClick={() => $w.utils.navigateTo({
              pageId: 'home'
            })} className="bg-orange-500 hover:bg-orange-600">
                  返回首页
                </Button>
              </div> : <div className="text-center py-12">
                <Search className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-white mb-2">搜索红色故事</h3>
                <p className="text-slate-400">输入关键词开始搜索您感兴趣的故事</p>
              </div>}
          </div>
        </main>
      </div>
    </div>;
}