// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { HardDrive, File, Image, Video, Music, FileText, Star, Clock, TrendingUp, Users, Download, Eye } from 'lucide-react';

export function MediaLibraryStats({
  totalFiles,
  totalSize,
  selectedCount,
  fileStats,
  showSelection = true
}) {
  const formatFileSize = bytes => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  return <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <File className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-white text-lg font-semibold">{totalFiles}</p>
              <p className="text-slate-400 text-sm">总文件数</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <HardDrive className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <p className="text-white text-lg font-semibold">{formatFileSize(totalSize)}</p>
              <p className="text-slate-400 text-sm">总大小</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {showSelection && <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-white text-lg font-semibold">{selectedCount}</p>
                <p className="text-slate-400 text-sm">已选择</p>
              </div>
            </div>
          </CardContent>
        </Card>}

      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-white text-lg font-semibold">{fileStats?.thisMonth || 0}</p>
              <p className="text-slate-400 text-sm">本月新增</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>;
}