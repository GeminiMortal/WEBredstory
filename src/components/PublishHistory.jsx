// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Card, CardContent, CardHeader, CardTitle, Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Input } from '@/components/ui';
// @ts-ignore;
import { Calendar, Clock, Eye, MessageCircle, Share2, Heart, Bookmark, TrendingUp, Filter, Search, MoreHorizontal, Edit, Trash2, BarChart3, Download, RefreshCw, AlertCircle, CheckCircle, XCircle, Pause, Play, Archive, Star } from 'lucide-react';

export function PublishHistory({
  onEdit,
  onView,
  onShare,
  onDelete
}) {
  const [history, setHistory] = useState([]);
  const [filteredHistory, setFilteredHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState([]);
  const [showBatchActions, setShowBatchActions] = useState(false);

  // 模拟加载发布历史数据
  useEffect(() => {
    loadHistory();
  }, []);
  useEffect(() => {
    filterAndSortHistory();
  }, [history, searchTerm, statusFilter, dateFilter, sortBy, sortOrder]);
  useEffect(() => {
    setShowBatchActions(selectedItems.length > 0);
  }, [selectedItems]);
  const loadHistory = async () => {
    setIsLoading(true);
    try {
      // 模拟从API加载发布历史
      const mockHistory = [{
        id: 1,
        title: '春天的故事',
        status: 'published',
        publishDate: '2025-01-15T10:30:00Z',
        lastModified: '2025-01-15T10:30:00Z',
        views: 1234,
        likes: 89,
        comments: 23,
        shares: 45,
        bookmarks: 67,
        category: '生活',
        tags: ['春天', '生活', '故事'],
        coverImage: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop',
        readTime: '5分钟阅读',
        language: 'zh-CN',
        region: 'global',
        featured: true,
        scheduledTime: null
      }, {
        id: 2,
        title: '技术分享：React最佳实践',
        status: 'scheduled',
        publishDate: '2025-01-20T14:00:00Z',
        lastModified: '2025-01-16T09:15:00Z',
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        bookmarks: 0,
        category: '技术',
        tags: ['React', '前端', '最佳实践'],
        coverImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
        readTime: '10分钟阅读',
        language: 'zh-CN',
        region: 'global',
        featured: false,
        scheduledTime: '2025-01-20T14:00:00Z'
      }, {
        id: 3,
        title: '旅行日记：西藏之行',
        status: 'draft',
        publishDate: null,
        lastModified: '2025-01-14T16:45:00Z',
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        bookmarks: 0,
        category: '旅行',
        tags: ['西藏', '旅行', '日记'],
        coverImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop',
        readTime: '8分钟阅读',
        language: 'zh-CN',
        region: 'global',
        featured: false,
        scheduledTime: null
      }, {
        id: 4,
        title: '美食探店：城市里的隐藏美味',
        status: 'published',
        publishDate: '2025-01-10T12:00:00Z',
        lastModified: '2025-01-10T12:00:00Z',
        views: 567,
        likes: 45,
        comments: 12,
        shares: 23,
        bookmarks: 34,
        category: '美食',
        tags: ['美食', '探店', '城市'],
        coverImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
        readTime: '3分钟阅读',
        language: 'zh-CN',
        region: 'global',
        featured: false,
        scheduledTime: null
      }, {
        id: 5,
        title: '读书笔记：《人类简史》',
        status: 'private',
        publishDate: '2025-01-08T18:30:00Z',
        lastModified: '2025-01-08T18:30:00Z',
        views: 123,
        likes: 8,
        comments: 2,
        shares: 1,
        bookmarks: 15,
        category: '读书',
        tags: ['读书', '笔记', '人类简史'],
        coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        readTime: '6分钟阅读',
        language: 'zh-CN',
        region: 'global',
        featured: false,
        scheduledTime: null
      }];
      setHistory(mockHistory);
    } catch (error) {
      console.error('加载发布历史失败:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const filterAndSortHistory = () => {
    let filtered = history;

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.category.toLowerCase().includes(searchTerm.toLowerCase()) || item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())));
    }

    // 状态过滤
    if (statusFilter !== 'all') {
      filtered = filtered.filter(item => item.status === statusFilter);
    }

    // 日期过滤
    if (dateFilter !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      switch (dateFilter) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
        case 'year':
          filterDate.setFullYear(now.getFullYear() - 1);
          break;
      }
      if (dateFilter !== 'all') {
        filtered = filtered.filter(item => {
          const itemDate = new Date(item.publishDate || item.lastModified);
          return itemDate >= filterDate;
        });
      }
    }

    // 排序
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'date':
          comparison = new Date(a.publishDate || a.lastModified) - new Date(b.publishDate || b.lastModified);
          break;
        case 'views':
          comparison = a.views - b.views;
          break;
        case 'likes':
          comparison = a.likes - b.likes;
          break;
        case 'comments':
          comparison = a.comments - b.comments;
          break;
        default:
          comparison = 0;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    setFilteredHistory(filtered);
  };
  const getStatusBadge = status => {
    switch (status) {
      case 'published':
        return <span className="px-2 py-1 bg-green-500 text-white text-xs rounded">已发布</span>;
      case 'draft':
        return <span className="px-2 py-1 bg-yellow-500 text-white text-xs rounded">草稿</span>;
      case 'scheduled':
        return <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded">定时发布</span>;
      case 'private':
        return <span className="px-2 py-1 bg-purple-500 text-white text-xs rounded">私密</span>;
      case 'archived':
        return <span className="px-2 py-1 bg-slate-500 text-white text-xs rounded">已归档</span>;
      default:
        return <span className="px-2 py-1 bg-slate-600 text-white text-xs rounded">未知</span>;
    }
  };
  const getStatusIcon = status => {
    switch (status) {
      case 'published':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'draft':
        return <Edit className="w-4 h-4 text-yellow-500" />;
      case 'scheduled':
        return <Clock className="w-4 h-4 text-blue-500" />;
      case 'private':
        return <Archive className="w-4 h-4 text-purple-500" />;
      case 'archived':
        return <Archive className="w-4 h-4 text-slate-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-slate-500" />;
    }
  };
  const formatDate = dateString => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };
  const formatDateTime = dateString => {
    return new Date(dateString).toLocaleString('zh-CN');
  };
  const handleSelectItem = itemId => {
    setSelectedItems(prev => prev.includes(itemId) ? prev.filter(id => id !== itemId) : [...prev, itemId]);
  };
  const handleSelectAll = () => {
    if (selectedItems.length === filteredHistory.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredHistory.map(item => item.id));
    }
  };
  const handleBatchDelete = () => {
    if (window.confirm(`确定要删除选中的 ${selectedItems.length} 个项目吗？`)) {
      setHistory(prev => prev.filter(item => !selectedItems.includes(item.id)));
      setSelectedItems([]);
    }
  };
  const handleBatchArchive = () => {
    setHistory(prev => prev.map(item => selectedItems.includes(item.id) ? {
      ...item,
      status: 'archived'
    } : item));
    setSelectedItems([]);
  };
  const handleDeleteItem = itemId => {
    if (window.confirm('确定要删除这个项目吗？')) {
      setHistory(prev => prev.filter(item => item.id !== itemId));
    }
  };
  const handleToggleFeatured = itemId => {
    setHistory(prev => prev.map(item => item.id === itemId ? {
      ...item,
      featured: !item.featured
    } : item));
  };
  const totalStats = {
    total: history.length,
    published: history.filter(item => item.status === 'published').length,
    draft: history.filter(item => item.status === 'draft').length,
    scheduled: history.filter(item => item.status === 'scheduled').length,
    private: history.filter(item => item.status === 'private').length,
    totalViews: history.reduce((sum, item) => sum + item.views, 0),
    totalLikes: history.reduce((sum, item) => sum + item.likes, 0),
    totalComments: history.reduce((sum, item) => sum + item.comments, 0)
  };
  if (isLoading) {
    return <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        <span className="ml-3 text-slate-400">加载中...</span>
      </div>;
  }
  return <div className="space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-white text-lg font-semibold">{totalStats.total}</p>
                <p className="text-slate-400 text-sm">总发布数</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <Eye className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-white text-lg font-semibold">{totalStats.totalViews.toLocaleString()}</p>
                <p className="text-slate-400 text-sm">总阅读量</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-white text-lg font-semibold">{totalStats.totalLikes}</p>
                <p className="text-slate-400 text-sm">总点赞数</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-white text-lg font-semibold">{totalStats.totalComments}</p>
                <p className="text-slate-400 text-sm">总评论数</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 搜索和过滤 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* 搜索 */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder="搜索标题、分类或标签..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 bg-slate-700 text-white border-slate-600" />
              </div>
            </div>

            {/* 过滤器 */}
            <div className="flex items-center space-x-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="published">已发布</SelectItem>
                  <SelectItem value="draft">草稿</SelectItem>
                  <SelectItem value="scheduled">定时发布</SelectItem>
                  <SelectItem value="private">私密</SelectItem>
                  <SelectItem value="archived">已归档</SelectItem>
                </SelectContent>
              </Select>

              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部时间</SelectItem>
                  <SelectItem value="today">今天</SelectItem>
                  <SelectItem value="week">本周</SelectItem>
                  <SelectItem value="month">本月</SelectItem>
                  <SelectItem value="year">今年</SelectItem>
                </SelectContent>
              </Select>

              <Select value={`${sortBy}-${sortOrder}`} onValueChange={value => {
              const [sort, order] = value.split('-');
              setSortBy(sort);
              setSortOrder(order);
            }}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date-desc">最新优先</SelectItem>
                  <SelectItem value="date-asc">最旧优先</SelectItem>
                  <SelectItem value="title-asc">标题 A-Z</SelectItem>
                  <SelectItem value="title-desc">标题 Z-A</SelectItem>
                  <SelectItem value="views-desc">阅读量降序</SelectItem>
                  <SelectItem value="views-asc">阅读量升序</SelectItem>
                  <SelectItem value="likes-desc">点赞数降序</SelectItem>
                  <SelectItem value="likes-asc">点赞数升序</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 批量操作 */}
      {showBatchActions && <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-white">已选择 {selectedItems.length} 个项目</span>
                <Button size="sm" onClick={handleSelectAll} variant="outline" className="border-slate-600 text-slate-300">
                  {selectedItems.length === filteredHistory.length ? '取消全选' : '全选'}
                </Button>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="sm" onClick={handleBatchArchive} variant="outline" className="border-slate-600 text-slate-300">
                  <Archive className="w-4 h-4 mr-1" />
                  归档
                </Button>
                <Button size="sm" onClick={handleBatchDelete} variant="outline" className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white">
                  <Trash2 className="w-4 h-4 mr-1" />
                  删除
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>}

      {/* 发布历史列表 */}
      <div className="space-y-4">
        {filteredHistory.map(item => <Card key={item.id} className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-start space-x-4">
                {/* 选择框 */}
                <input type="checkbox" checked={selectedItems.includes(item.id)} onChange={() => handleSelectItem(item.id)} className="mt-1 w-4 h-4 text-orange-500 bg-slate-700 border-slate-600 rounded focus:ring-orange-500" />

                {/* 封面图片 */}
                <div className="w-20 h-16 bg-slate-700 rounded-lg overflow-hidden flex-shrink-0">
                  {item.coverImage ? <img src={item.coverImage} alt={item.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-slate-600 rounded"></div>
                    </div>}
                </div>

                {/* 内容信息 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusIcon(item.status)}
                        {getStatusBadge(item.status)}
                        {item.featured && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                      </div>
                      
                      <h3 className="text-white font-medium text-lg mb-1 truncate">{item.title}</h3>
                      
                      <div className="flex items-center space-x-4 text-sm text-slate-400 mb-2">
                        <span>{item.category}</span>
                        <span>{item.readTime}</span>
                        {item.publishDate && <span>发布于 {formatDate(item.publishDate)}</span>}
                        {item.scheduledTime && <span className="text-blue-400">定时发布 {formatDateTime(item.scheduledTime)}</span>}
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.tags.map((tag, index) => <span key={index} className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
                            {tag}
                          </span>)}
                      </div>

                      {/* 统计数据 */}
                      {item.status === 'published' && <div className="flex items-center space-x-6 text-sm text-slate-400">
                          <span className="flex items-center">
                            <Eye className="w-4 h-4 mr-1" />
                            {item.views}
                          </span>
                          <span className="flex items-center">
                            <Heart className="w-4 h-4 mr-1" />
                            {item.likes}
                          </span>
                          <span className="flex items-center">
                            <MessageCircle className="w-4 h-4 mr-1" />
                            {item.comments}
                          </span>
                          <span className="flex items-center">
                            <Share2 className="w-4 h-4 mr-1" />
                            {item.shares}
                          </span>
                          <span className="flex items-center">
                            <Bookmark className="w-4 h-4 mr-1" />
                            {item.bookmarks}
                          </span>
                        </div>}
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex items-center space-x-2 ml-4">
                      <Button size="sm" onClick={() => onView(item.id)} variant="ghost" className="text-slate-400 hover:text-white">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" onClick={() => onEdit(item.id)} variant="ghost" className="text-slate-400 hover:text-white">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" onClick={() => onShare(item.id)} variant="ghost" className="text-slate-400 hover:text-white">
                        <Share2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" onClick={() => handleToggleFeatured(item.id)} variant="ghost" className="text-slate-400 hover:text-yellow-500">
                        <Star className={`w-4 h-4 ${item.featured ? 'text-yellow-500 fill-current' : ''}`} />
                      </Button>
                      <Button size="sm" onClick={() => handleDeleteItem(item.id)} variant="ghost" className="text-slate-400 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>)}

        {filteredHistory.length === 0 && <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">没有找到发布记录</h3>
            <p className="text-slate-400">
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all' ? '尝试调整搜索条件或过滤器' : '还没有发布任何内容'}
            </p>
          </div>}
      </div>
    </div>;
}