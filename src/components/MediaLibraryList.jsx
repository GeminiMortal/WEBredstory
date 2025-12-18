// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, Button } from '@/components/ui';
// @ts-ignore;
import { Eye, Star, Download, Copy, Trash2, MoreHorizontal, Image, Video, Music, FileText, File, Calendar, HardDrive, Tag } from 'lucide-react';

export function MediaLibraryList({
  files,
  selectedFiles,
  onFileSelect,
  onFilePreview,
  onFileStar,
  onFileDownload,
  onFileCopy,
  onFileDelete,
  onFileMore,
  showActions = true
}) {
  const getFileIcon = type => {
    switch (type) {
      case 'image':
        return Image;
      case 'video':
        return Video;
      case 'audio':
        return Music;
      case 'document':
        return FileText;
      default:
        return File;
    }
  };
  const getFileTypeColor = type => {
    switch (type) {
      case 'image':
        return 'text-green-500 bg-green-500 bg-opacity-20';
      case 'video':
        return 'text-blue-500 bg-blue-500 bg-opacity-20';
      case 'audio':
        return 'text-purple-500 bg-purple-500 bg-opacity-20';
      case 'document':
        return 'text-orange-500 bg-orange-500 bg-opacity-20';
      default:
        return 'text-slate-500 bg-slate-500 bg-opacity-20';
    }
  };
  const formatFileSize = bytes => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  const formatDate = dateString => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };
  return <div className="space-y-2">
      {files.map(file => {
      const Icon = getFileIcon(file.type);
      const isSelected = selectedFiles.includes(file.id);
      return <Card key={file.id} className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:border-orange-500 ${isSelected ? 'border-orange-500 ring-2 ring-orange-500 ring-opacity-50' : ''}`} onClick={() => onFileSelect(file)}>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-lg ${getFileTypeColor(file.type)} flex items-center justify-center flex-shrink-0`}>
                  {file.type === 'image' ? <img src={file.url} alt={file.name} className="w-full h-full object-cover rounded-lg" /> : <Icon className="w-6 h-6" />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-white font-medium truncate">
                      {file.name}
                    </h4>
                    {file.starred && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-slate-400">
                    <span>{formatFileSize(file.size)}</span>
                    <span>{formatDate(file.createdAt)}</span>
                    <span className={`px-2 py-1 rounded text-xs ${getFileTypeColor(file.type)}`}>
                      {file.type}
                    </span>
                    {file.description && <span className="truncate max-w-xs">{file.description}</span>}
                  </div>
                  {file.tags && file.tags.length > 0 && <div className="flex items-center space-x-2 mt-1">
                      <Tag className="w-3 h-3 text-slate-500" />
                      <div className="flex flex-wrap gap-1">
                        {file.tags.slice(0, 3).map((tag, index) => <span key={index} className="text-xs text-slate-500">
                            {tag}
                          </span>)}
                        {file.tags.length > 3 && <span className="text-xs text-slate-500">+{file.tags.length - 3}</span>}
                      </div>
                    </div>}
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button size="sm" onClick={e => {
                e.stopPropagation();
                onFilePreview(file);
              }} variant="ghost" className="text-slate-400 hover:text-white">
                    <Eye className="w-4 h-4" />
                  </Button>
                  {showActions && <>
                      <Button size="sm" onClick={e => {
                  e.stopPropagation();
                  onFileStar(file.id);
                }} variant="ghost" className="text-slate-400 hover:text-yellow-500">
                        <Star className={`w-4 h-4 ${file.starred ? 'text-yellow-500 fill-current' : ''}`} />
                      </Button>
                      <Button size="sm" onClick={e => {
                  e.stopPropagation();
                  onFileCopy(file.url);
                }} variant="ghost" className="text-slate-400 hover:text-white">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button size="sm" onClick={e => {
                  e.stopPropagation();
                  onFileDownload(file.url, file.name);
                }} variant="ghost" className="text-slate-400 hover:text-white">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button size="sm" onClick={e => {
                  e.stopPropagation();
                  onFileDelete(file.id);
                }} variant="ghost" className="text-slate-400 hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" onClick={e => {
                  e.stopPropagation();
                  onFileMore(file);
                }} variant="ghost" className="text-slate-400 hover:text-white">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </>}
                </div>
              </div>
            </CardContent>
          </Card>;
    })}
    </div>;
}