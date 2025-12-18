// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Book, Edit, Eye, Heart, Calendar, Filter, Grid, List } from 'lucide-react';

export function ProfileStories({
  stories,
  onStoryClick,
  onEditStory
}) {
  const [viewMode, setViewMode] = useState('grid');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const filteredStories = stories.filter(story => {
    if (statusFilter === 'all') return true;
    return story.status === statusFilter;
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
    }
  });
  return <div className="space-y-6">
      {/* 筛选和排序 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="published">已发布</SelectItem>
                  <SelectItem value="draft">草稿</SelectItem>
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
                  <SelectItem value="date">发布时间</SelectItem>
                  <SelectItem value="views">阅读量</SelectItem>
                  <SelectItem value="likes">点赞数</SelectItem>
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
        </CardContent>
      </Card>

      {/* 故事列表 */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {filteredStories.map(story => <Card key={story.id} className="bg-slate-800 border-slate-700 hover:shadow-lg transition-all">
            <CardContent className="p-4">
              {viewMode === 'grid' ? <div className="space-y-3">
                  <h3 className="font-medium text-white mb-2">{story.title}</h3>
                  <p className="text-sm text-slate-400 line-clamp-3">{story.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {story.date}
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
                  <div className="flex space-x-2 pt-2">
                    <Button size="sm" onClick={() => onStoryClick(story.id)} className="flex-1 bg-slate-700 hover:bg-slate-600">
                      查看
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => onEditStory(story.id)} className="flex-1 border-slate-600 text-slate-300">
                      <Edit className="w-3 h-3 mr-1" />
                      编辑
                    </Button>
                  </div>
                </div> : <div className="flex items-center space-x-4">
                  <div className="flex-1">
                    <h3 className="font-medium text-white mb-1">{story.title}</h3>
                    <p className="text-sm text-slate-400 line-clamp-2 mb-2">{story.excerpt}</p>
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {story.date}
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
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={() => onStoryClick(story.id)} className="bg-slate-700 hover:bg-slate-600">
                      查看
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => onEditStory(story.id)} className="border-slate-600 text-slate-300">
                      <Edit className="w-3 h-3 mr-1" />
                      编辑
                    </Button>
                  </div>
                </div>}
            </CardContent>
          </Card>)}
      </div>

      {filteredStories.length === 0 && <div className="text-center py-12">
          <Book className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">暂无故事</h3>
          <p className="text-slate-400">开始创作您的第一个红色故事吧</p>
        </div>}
    </div>;
}