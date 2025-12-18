// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { Trash2, Move, Download, Star, Copy, Tag, FolderOpen } from 'lucide-react';

export function MediaLibraryBatchActions({
  selectedFiles,
  totalFiles,
  onSelectAll,
  onClearSelection,
  onDelete,
  onMove,
  onDownload,
  onToggleStar,
  onCopy,
  onTag,
  folders = []
}) {
  if (selectedFiles.length === 0) return null;
  return <Card className="bg-slate-800 border-slate-700">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-white">已选择 {selectedFiles.length} 个文件</span>
            <Button size="sm" onClick={onSelectAll} variant="outline" className="border-slate-600 text-slate-300">
              {selectedFiles.length === totalFiles ? '取消全选' : '全选'}
            </Button>
            <Button size="sm" onClick={onClearSelection} variant="outline" className="border-slate-600 text-slate-300">
              清空选择
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            {folders.length > 0 && <Select onValueChange={onMove}>
                <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                  <SelectValue placeholder="移动到..." />
                </SelectTrigger>
                <SelectContent>
                  {folders.map(folder => <SelectItem key={folder.id} value={folder.id}>
                      {folder.name}
                    </SelectItem>)}
                </SelectContent>
              </Select>}
            
            <Button size="sm" onClick={onToggleStar} variant="outline" className="border-slate-600 text-slate-300">
              <Star className="w-4 h-4 mr-1" />
              收藏
            </Button>
            
            <Button size="sm" onClick={onCopy} variant="outline" className="border-slate-600 text-slate-300">
              <Copy className="w-4 h-4 mr-1" />
              复制链接
            </Button>
            
            <Button size="sm" onClick={onDownload} variant="outline" className="border-slate-600 text-slate-300">
              <Download className="w-4 h-4 mr-1" />
              下载
            </Button>
            
            <Button size="sm" onClick={onTag} variant="outline" className="border-slate-600 text-slate-300">
              <Tag className="w-4 h-4 mr-1" />
              标签
            </Button>
            
            <Button size="sm" onClick={onDelete} variant="outline" className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white">
              <Trash2 className="w-4 h-4 mr-1" />
              删除
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>;
}