// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Search, Filter, ChevronLeft, ChevronRight, BookOpen, Users, Calendar, Star } from 'lucide-react';

export default function Stories(props) {
  const {
    $w
  } = props;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // 从URL参数获取初始值
  useEffect(() => {
    const params = $w.page.dataset.params;
    if (params.search) {
      setSearchQuery(params.search);
    }
    if (params.category) {
      setSelectedCategory(params.category);
    }
  }, [$w.page.dataset.params]);

  // 模拟故事数据
  const allStories = [{
    id: 1,
    title: "长征精神永放光芒",
    excerpt: "二万五千里长征，是中国共产党领导红军创造的伟大奇迹，铸就了伟大的长征精神。这段艰苦卓绝的征程，不仅是中国革命史上的光辉篇章，更是人类历史上的伟大壮举...",
    category: "历史事件",
    author: "李明",
    readTime: "8分钟",
    date: "2024-01-15",
    image: "https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=500&h=300&fit=crop"
  }, {
    id: 2,
    title: "雷锋精神的时代价值",
    excerpt: "雷锋同志用短暂的一生诠释了全心全意为人民服务的崇高精神，成为时代的楷模。他的精神激励着一代又一代中国人，在平凡的岗位上做出不平凡的贡献...",
    category: "革命英雄",
    author: "王芳",
    readTime: "6分钟",
    date: "2024-01-14",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&h=300&fit=crop"
  }, {
    id: 3,
    title: "井冈山精神照亮前行路",
    excerpt: "井冈山是中国革命的摇篮，井冈山精神是中国共产党宝贵的精神财富。坚定信念、艰苦奋斗、实事求是、敢闯新路、依靠群众、勇于胜利，这些精神特质至今仍然闪耀着时代光芒...",
    category: "红色文化",
    author: "张华",
    readTime: "10分钟",
    date: "2024-01-13",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop"
  }, {
    id: 4,
    title: "焦裕禄精神：人民的好书记",
    excerpt: "焦裕禄同志在兰考县工作期间，以'心中装着全体人民、唯独没有他自己'的公仆情怀，带领群众治理'三害'，用生命诠释了共产党人的初心使命...",
    category: "革命英雄",
    author: "刘强",
    readTime: "7分钟",
    date: "2024-01-12",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&h=300&fit=crop"
  }, {
    id: 5,
    title: "延安精神：中国革命的精神灯塔",
    excerpt: "延安精神是中国共产党在延安时期培育的伟大革命精神，是党的性质和宗旨的集中体现。坚定正确的政治方向、解放思想实事求是的思想路线、全心全意为人民服务的根本宗旨...",
    category: "红色文化",
    author: "陈静",
    readTime: "9分钟",
    date: "2024-01-11",
    image: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?w=500&h=300&fit=crop"
  }, {
    id: 6,
    title: "抗日战争中的英雄事迹",
    excerpt: "在中华民族最危险的时刻，无数英雄儿女挺身而出，用鲜血和生命捍卫了民族尊严。他们的英勇事迹永远铭刻在人民心中，激励着后人继续前进...",
    category: "历史事件",
    author: "赵明",
    readTime: "12分钟",
    date: "2024-01-10",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop"
  }];
  const categories = [{
    value: 'all',
    label: '全部分类',
    icon: BookOpen
  }, {
    value: '革命英雄',
    label: '革命英雄',
    icon: Users
  }, {
    value: '历史事件',
    label: '历史事件',
    icon: Calendar
  }, {
    value: '红色文化',
    label: '红色文化',
    icon: Star
  }];

  // 过滤故事
  const filteredStories = allStories.filter(story => {
    const matchesSearch = story.title.toLowerCase().includes(searchQuery.toLowerCase()) || story.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || story.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // 分页
  const storiesPerPage = 6;
  const totalPages = Math.ceil(filteredStories.length / storiesPerPage);
  const startIndex = (currentPage - 1) * storiesPerPage;
  const paginatedStories = filteredStories.slice(startIndex, startIndex + storiesPerPage);
  const handleSearch = () => {
    setCurrentPage(1);
  };
  const handleCategoryChange = value => {
    setSelectedCategory(value);
    setCurrentPage(1);
  };
  const handleStoryClick = storyId => {
    $w.utils.navigateTo({
      pageId: 'story-detail',
      params: {
        id: storyId
      }
    });
  };
  return <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'home'
            })} className="text-2xl font-bold text-red-600 hover:text-red-700">
                红色故事
              </button>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'home'
            })} className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                首页
              </button>
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'stories'
            })} className="text-gray-900 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                故事列表
              </button>
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'about'
            })} className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium transition-colors">
                关于我们
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* 页面标题 */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">红色故事库</h1>
          <p className="text-red-100 text-lg">
            共收录 {filteredStories.length} 篇红色故事，传承革命精神，弘扬红色文化
          </p>
        </div>
      </section>

      {/* 搜索和筛选 */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* 搜索框 */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input type="text" placeholder="搜索故事标题或内容..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSearch()} className="pl-10 pr-4 py-2" />
              </div>
            </div>

            {/* 分类筛选 */}
            <div className="lg:w-48">
              <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                <SelectTrigger>
                  <SelectValue placeholder="选择分类" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => {
                  const Icon = category.icon;
                  return <SelectItem key={category.value} value={category.value}>
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {category.label}
                        </div>
                      </SelectItem>;
                })}
                </SelectContent>
              </Select>
            </div>

            {/* 移动端筛选按钮 */}
            <Button variant="outline" className="lg:hidden" onClick={() => setMobileFilterOpen(!mobileFilterOpen)}>
              <Filter className="w-4 h-4 mr-2" />
              筛选
            </Button>
          </div>

          {/* 移动端筛选面板 */}
          {mobileFilterOpen && <div className="mt-4 pt-4 border-t lg:hidden">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
                  <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择分类" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => {
                    const Icon = category.icon;
                    return <SelectItem key={category.value} value={category.value}>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" />
                              {category.label}
                            </div>
                          </SelectItem>;
                  })}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>}
        </div>
      </section>

      {/* 故事列表 */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {paginatedStories.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedStories.map(story => <Card key={story.id} className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden" onClick={() => handleStoryClick(story.id)}>
                  <div className="aspect-video overflow-hidden">
                    <img src={story.image} alt={story.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  </div>
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                        {story.category}
                      </span>
                      <span className="text-xs text-gray-500">{story.readTime}</span>
                    </div>
                    <CardTitle className="text-xl text-gray-900 hover:text-red-600 transition-colors">
                      {story.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 line-clamp-3">{story.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div>
                        <span>作者：{story.author}</span>
                        <span className="mx-2">•</span>
                        <span>{story.date}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>)}
            </div> : <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">暂无相关故事</h3>
              <p className="text-gray-500">请尝试其他搜索条件或分类</p>
            </div>}

          {/* 分页 */}
          {totalPages > 1 && <div className="flex justify-center items-center mt-8 space-x-2">
              <Button variant="outline" onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1} className="flex items-center gap-2">
                <ChevronLeft className="w-4 h-4" />
                上一页
              </Button>
              
              <div className="flex items-center space-x-1">
                {Array.from({
              length: totalPages
            }, (_, i) => i + 1).map(page => <Button key={page} variant={currentPage === page ? "default" : "outline"} onClick={() => setCurrentPage(page)} className={`w-10 h-10 ${currentPage === page ? 'bg-red-600 hover:bg-red-700 text-white' : 'text-gray-700 hover:text-red-600'}`}>
                    {page}
                  </Button>)}
              </div>

              <Button variant="outline" onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} className="flex items-center gap-2">
                下一页
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>}
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-red-500 mb-4">红色故事</h3>
            <p className="text-gray-400 mb-6">
              传承红色基因，弘扬革命精神，培育时代新人
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'home'
            })} className="hover:text-white transition-colors">
                首页
              </button>
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'stories'
            })} className="hover:text-white transition-colors">
                故事列表
              </button>
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'about'
            })} className="hover:text-white transition-colors">
                关于我们
              </button>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-gray-500">
              © 2024 红色故事. 传承红色基因，讲好中国故事
            </div>
          </div>
        </div>
      </footer>
    </div>;
}