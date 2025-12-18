// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { Search, Filter, Calendar, Tag, Folder } from 'lucide-react';

export function MediaLibraryFilters({
  searchTerm,
  onSearchChange,
  filterType,
  onFilterTypeChange,
  filterDate,
  onFilterDateChange,
  filterFolder,
  onFilterFolderChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  folders = []
}) {
  return <Card className="bg-slate-800 border-slate-700">
      <CardContent className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* 搜索 */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="搜索文件名、标签或描述..." value={searchTerm} onChange={e => onSearchChange(e.target.value)} className="pl-10 bg-slate-700 text-white border-slate-600" />
            </div>
          </div>

          {/* 过滤器 */}
          <div className="flex items-center space-x-3">
            <Select value={filterType} onValueChange={onFilterTypeChange}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类型</SelectItem>
                <SelectItem value="image">图片</SelectItem>
                <SelectItem value="video">视频</SelectItem>
                <SelectItem value="audio">音频</SelectItem>
                <SelectItem value="document">文档</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterDate} onValueChange={onFilterDateChange}>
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

            {folders.length > 0 && <Select value={filterFolder} onValueChange={onFilterFolderChange}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部文件夹</SelectItem>
                  {folders.map(folder => <SelectItem key={folder.id} value={folder.id}>
                      {folder.name}
                    </SelectItem>)}
                </SelectContent>
              </Select>}

            <Select value={`${sortBy}-${sortOrder}`} onValueChange={value => {
            const [sort, order] = value.split('-');
            onSortByChange(sort);
            onSortOrderChange(order);
          }}>
              <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">最新优先</SelectItem>
                <SelectItem value="date-asc">最旧优先</SelectItem>
                <SelectItem value="name-asc">名称 A-Z</SelectItem>
                <SelectItem value="name-desc">名称 Z-A</SelectItem>
                <SelectItem value="size-desc">大小降序</SelectItem>
                <SelectItem value="size-asc">大小升序</SelectItem>
                <SelectItem value="modified-desc">最近修改</SelectItem>
                <SelectItem value="modified-asc">最早修改</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>;
}