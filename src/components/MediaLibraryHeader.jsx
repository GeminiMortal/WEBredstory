// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { Upload, Settings, Grid, List, Search, Filter } from 'lucide-react';

export function MediaLibraryHeader({
  title,
  onUpload,
  onSettings,
  viewMode,
  onViewModeChange,
  showUpload = true,
  showSettings = true,
  showViewToggle = true
}) {
  return <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      <div className="flex items-center space-x-3">
        {showViewToggle && <div className="flex bg-slate-700 rounded-lg p-1">
            <Button size="sm" onClick={() => onViewModeChange('grid')} variant={viewMode === 'grid' ? 'default' : 'ghost'} className={viewMode === 'grid' ? 'bg-orange-500' : 'text-slate-400'}>
              <Grid className="w-4 h-4" />
            </Button>
            <Button size="sm" onClick={() => onViewModeChange('list')} variant={viewMode === 'list' ? 'default' : 'ghost'} className={viewMode === 'list' ? 'bg-orange-500' : 'text-slate-400'}>
              <List className="w-4 h-4" />
            </Button>
          </div>}
        
        {showUpload && <Button onClick={onUpload} className="bg-orange-500 hover:bg-orange-600">
            <Upload className="w-4 h-4 mr-2" />
            上传文件
          </Button>}
        
        {showSettings && <Button onClick={onSettings} variant="outline" className="border-slate-600 text-slate-300">
            <Settings className="w-4 h-4" />
          </Button>}
      </div>
    </div>;
}