// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent, Button } from '@/components/ui';
// @ts-ignore;
import { Eye, Star, Download, MoreHorizontal, Image, Video, Music, FileText, File } from 'lucide-react';

export function MediaLibraryGrid({
  files,
  selectedFiles,
  onFileSelect,
  onFilePreview,
  onFileStar,
  onFileDownload,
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
  return <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      {files.map(file => {
      const Icon = getFileIcon(file.type);
      const isSelected = selectedFiles.includes(file.id);
      return <Card key={file.id} className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:border-orange-500 ${isSelected ? 'border-orange-500 ring-2 ring-orange-500 ring-opacity-50' : ''}`} onClick={() => onFileSelect(file)}>
            <CardContent className="p-3">
              <div className="aspect-square bg-slate-700 rounded-lg mb-3 overflow-hidden relative">
                {file.type === 'image' ? <img src={file.url} alt={file.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-slate-500" />
                  </div>}
                {file.starred && <div className="absolute top-2 right-2">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  </div>}
              </div>
              
              <h4 className="text-white text-sm font-medium truncate mb-1">
                {file.name}
              </h4>
              <p className="text-slate-400 text-xs mb-2">
                {formatFileSize(file.size)}
              </p>
              
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-xs ${getFileTypeColor(file.type)}`}>
                  {file.type}
                </span>
                <div className="flex space-x-1">
                  <Button size="sm" onClick={e => {
                e.stopPropagation();
                onFilePreview(file);
              }} variant="ghost" className="text-slate-400 hover:text-white p-1">
                    <Eye className="w-3 h-3" />
                  </Button>
                  {showActions && <Button size="sm" onClick={e => {
                e.stopPropagation();
                onFileStar(file.id);
              }} variant="ghost" className="text-slate-400 hover:text-yellow-500 p-1">
                    <Star className={`w-3 h-3 ${file.starred ? 'text-yellow-500 fill-current' : ''}`} />
                  </Button>}
                </div>
              </div>
            </CardContent>
          </Card>;
    })}
    </div>;
}