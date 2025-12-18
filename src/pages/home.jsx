// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { Search, ChevronLeft, ChevronRight, Home as HomeIcon, Settings, Plus, Eye, Heart, Clock, User, Book, Edit, TrendingUp, Users, BarChart3 } from 'lucide-react';

export default function HomePage(props) {
  const {
    $w
  } = props;
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 模拟故事数据
  const featuredStories = [{
    id: 1,
    title: "王二小：诱敌入伏的儿童团员",
    excerpt: "抗日战争时期，为保护转移的乡亲，假装给迷路的日寇带路，将敌人引入八路军埋伏圈。敌人察觉上当后，用刺刀将他刺死，年仅13岁。",
    author: "251203119",
    date: "11月24日",
    readTime: "1分钟阅读",
    views: 0,
    likes: 0,
    image: "https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=800&h=400&fit=crop"
  }, {
    id: 2,
    title: "八女投江",
    excerpt: "1938年，东北抗日联军的八位女战士随部队西征，途中遭遇日伪军突袭。为掩护大部队和群众转移，她们主动吸引...",
    author: "251203131",
    date: "11月24日",
    readTime: "1分钟阅读",
    views: 0,
    likes: 0,
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=400&fit=crop"
  }, {
    id: 3,
    title: "欧阳海舍身救列车",
    excerpt: "1963年，欧阳海所在部队野营训练时，一列火车疾驰而来，军马受惊闯入铁道。危急时刻他奋不顾身冲上前，拼...",
    author: "251203130",
    date: "11月24日",
    readTime: "1分钟阅读",
    views: 0,
    likes: 0,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop"
  }];
  const storyThumbnails = ["八女投江", "欧阳海", "小兵张嘎", "赵一曼", "黄文秀", "王进喜", "谷文昌", "焦裕禄", "雷锋", "董存瑞"];
  const allStories = [{
    id: 1,
    title: "八女投江",
    excerpt: "1938年，东北抗日联军的八位女战士随部队西征，途中遭遇日伪军突袭。为掩护大部队和群众转移，她们主动吸引...",
    author: "251203131",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=250&fit=crop"
  }, {
    id: 2,
    title: "欧阳海舍身救列车",
    excerpt: "1963年，欧阳海所在部队野营训练时，一列火车疾驰而来，军马受惊闯入铁道。危急时刻他奋不顾身冲上前，拼...",
    author: "251203130",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop"
  }, {
    id: 3,
    title: "小兵张嘎",
    excerpt: "抗日战争时期，白洋淀少年张嘎的奶奶为掩护八路军被鬼子杀害，侦察连长钟亮被捕。他立志报仇并投身游击队，...",
    author: "251203129",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=250&fit=crop"
  }, {
    id: 4,
    title: "赵一曼宁死不屈",
    excerpt: "赵一曼1926年入党，九一八事变后赴东北领导抗日斗争。1935年她为掩护部队突围重伤被俘，日军用烙铁烙皮肉等...",
    author: "251203128",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?w=400&h=250&fit=crop"
  }, {
    id: 5,
    title: "黄文秀：扶贫路上的青春之花",
    excerpt: "放弃大城市工作机会，回到家乡百色投身扶贫。驻村期间帮村里发展特色产业，改善村民生活。2019年在返程途...",
    author: "251203127",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop"
  }, {
    id: 6,
    title: "王进喜：铁人精神的践行者",
    excerpt: "大庆油田开发建设中，他带领钻井队克服极端困难。曾用身体搅拌泥浆制服井喷，'宁肯少活二十年，拼命也要拿下...",
    author: "251203126",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?w=400&h=250&fit=crop"
  }, {
    id: 7,
    title: "谷文昌：荒岛变绿洲的筑梦人",
    excerpt: "在福建东山岛任职期间，立志改变荒岛风沙肆虐的现状。带领群众种下大量木麻黄，历经多年将荒岛变为绿洲，为...",
    author: "251203125",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?w=400&h=250&fit=crop"
  }, {
    id: 8,
    title: "焦裕禄：兰考治沙的人民公仆",
    excerpt: "担任兰考县委书记时，扎根沙区带领群众种植泡桐防沙治沙。身患重病仍坚守岗位，改善当地贫困面貌，是全心全...",
    author: "251203124",
    date: "2025年11月24日",
    readTime: "1分钟阅读",
    views: 0,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop"
  }];
  const handleSearch = () => {
    if (searchQuery.trim()) {
      $w.utils.navigateTo({
        pageId: 'stories',
        params: {
          search: searchQuery
        }
      });
    }
  };
  const handleStoryClick = storyId => {
    $w.utils.navigateTo({
      pageId: 'story-detail',
      params: {
        id: storyId
      }
    });
  };
  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + featuredStories.length) % featuredStories.length);
  };
  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % featuredStories.length);
  };
  const handleThumbnailClick = index => {
    setCurrentSlide(index);
  };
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
            <button className="nav-item flex items-center px-4 py-3 rounded-lg bg-orange-500 text-white w-full text-left">
              <HomeIcon className="w-5 h-5 mr-3" />
              主页
            </button>
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'admin'
          })} className="nav-item flex items-center px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 w-full text-left">
              <Settings className="w-5 h-5 mr-3" />
              管理
            </button>
          </nav>
        </div>
        
        {/* 侧边栏收起按钮 */}
        <div className="p-4 border-t border-slate-700">
          <button className="bg-slate-700 hover:bg-slate-600 p-2 rounded-full">
            <ChevronLeft className="w-4 h-4" />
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
          <h1 className="text-2xl font-bold text-orange-500">红色故事</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Input type="text" placeholder="搜索故事..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSearch()} className="bg-slate-700 text-white px-4 py-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <Search className="absolute right-3 top-2.5 text-slate-400 w-5 h-5" />
            </div>
            <Button onClick={() => $w.utils.navigateTo({
            pageId: 'admin'
          })} className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              新建故事
            </Button>
          </div>
        </header>
        
        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          {/* 顶部横幅 */}
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-12 mb-6 rounded-lg text-center">
            <h2 className="text-5xl font-bold text-orange-500 mb-4">红色故事</h2>
            <p className="text-xl text-slate-300">传承红色基因，讲述革命故事，让历史在新时代焕发光芒</p>
          </div>
          
          {/* 故事轮播 */}
          <div className="relative mb-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="relative overflow-hidden rounded-lg">
                  <img src={featuredStories[currentSlide].image} alt={featuredStories[currentSlide].title} className="w-full h-80 object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-end p-6">
                    <h3 className="text-2xl font-bold mb-2">{featuredStories[currentSlide].title}</h3>
                    <p className="text-slate-300 mb-4">{featuredStories[currentSlide].excerpt}</p>
                    <div className="flex items-center space-x-4 text-sm text-slate-400 mb-4">
                      <span className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        {featuredStories[currentSlide].author}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {featuredStories[currentSlide].date}
                      </span>
                      <span className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        {featuredStories[currentSlide].views}
                      </span>
                      <span className="flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        {featuredStories[currentSlide].likes}
                      </span>
                    </div>
                    <Button onClick={() => handleStoryClick(featuredStories[currentSlide].id)} className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg inline-flex items-center">
                      <Eye className="w-4 h-4 mr-2" />
                      阅读故事
                    </Button>
                  </div>
                </div>
                
                {/* 轮播导航按钮 */}
                <button onClick={handlePrevSlide} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-slate-800 hover:bg-slate-700 p-2 rounded-full cursor-pointer">
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>
                <button onClick={handleNextSlide} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-slate-800 hover:bg-slate-700 p-2 rounded-full cursor-pointer">
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
                
                {/* 轮播指示器 */}
                <div className="flex justify-center mt-4 space-x-2">
                  {featuredStories.map((_, index) => <div key={index} onClick={() => handleThumbnailClick(index)} className={`w-3 h-3 rounded-full cursor-pointer ${index === currentSlide ? 'bg-orange-500' : 'bg-slate-400'}`} />)}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* 故事缩略图 */}
          <div className="grid grid-cols-10 gap-2 mb-6">
            {storyThumbnails.map((title, index) => <div key={index} className="bg-slate-800 rounded-lg overflow-hidden hover:scale-105 transition-transform cursor-pointer">
                <img src={`https://images.placeholders.dev/100x100/?text=${title}`} alt={title} className="w-full h-full object-cover" />
              </div>)}
          </div>
          
          {/* 故事列表 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allStories.map(story => <Card key={story.id} className="bg-slate-800 border-slate-700 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer" onClick={() => handleStoryClick(story.id)}>
                <img src={story.image} alt={story.title} className="w-full h-48 object-cover" />
                <CardContent className="p-4">
                  <h3 className="text-xl font-bold text-orange-500 mb-2">{story.title}</h3>
                  <p className="text-slate-300 mb-4 line-clamp-3">{story.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {story.author}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {story.date}
                    </span>
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {story.views}
                    </span>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </main>
      </div>
    </div>;
}