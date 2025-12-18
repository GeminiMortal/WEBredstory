// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { Folder, FolderOpen, Image, Video, Music, FileText, Star, Clock, HardDrive } from 'lucide-react';

export function MediaLibraryFolders({
  folders,
  currentFolder,
  onFolderChange,
  showStats = true
}) {
  const getFolderIcon = folderId => {
    switch (folderId) {
      case 'images':
        return Image;
      case 'videos':
        return Video;
      case 'audio':
        return Music;
      case 'documents':
        return FileText;
      case 'favorites':
        return Star;
      case 'recent':
        return Clock;
      default:
        return Folder;
    }
  };
  return <div className="flex items-center space-x-2 mb-6">
      <Button variant="ghost" size="sm" onClick={() => onFolderChange('root')} className={`text-slate-300 hover:text-white ${currentFolder === 'root' ? 'text-orange-500' : ''}`}>
        <Folder className="w-4 h-4 mr-1" />
        根目录
      </Button>
      {folders.filter(folder => folder.id !== 'root').map(folder => {
      const Icon = getFolderIcon(folder.id);
      return <Button key={folder.id} variant="ghost" size="sm" onClick={() => onFolderChange(folder.id)} className={`text-slate-300 hover:text-white ${currentFolder === folder.id ? 'text-orange-500' : ''}`}>
          <Icon className="w-4 h-4 mr-1" />
          {folder.name}
          {showStats && folder.count > 0 && <span className="ml-1 text-xs text-slate-500">({folder.count})</span>}
        </Button>;
    })}
    </div>;
}