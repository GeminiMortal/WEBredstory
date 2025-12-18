// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { Home, Settings, Folder, Upload, HardDrive, Cloud, Database } from 'lucide-react';

// @ts-ignore;
import { Navigation } from '@/components/Navigation';
// @ts-ignore;
import { FileManager } from '@/components/FileManager';
export default function FilesPage(props) {
  const {
    $w
  } = props;
  const [storageMode, setStorageMode] = useState('local'); // local or cloud

  const handleFileSelect = file => {
    // 处理文件选择逻辑
    console.log('Selected file:', file);
  };
  const getStorageStats = () => {
    const savedFiles = localStorage.getItem('uploadedFiles');
    if (savedFiles) {
      try {
        const files = JSON.parse(savedFiles);
        const totalSize = files.reduce((sum, file) => sum + file.size, 0);
        return {
          count: files.length,
          totalSize: totalSize,
          totalSizeFormatted: formatFileSize(totalSize)
        };
      } catch (error) {
        return {
          count: 0,
          totalSize: 0,
          totalSizeFormatted: '0 Bytes'
        };
      }
    }
    return {
      count: 0,
      totalSize: 0,
      totalSizeFormatted: '0 Bytes'
    };
  };
  const formatFileSize = bytes => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  const stats = getStorageStats();
  return <div className="min-h-screen bg-slate-900 text-white flex">
      {/* 左侧导航栏 */}
      <Navigation currentPage="files" $w={$w} />

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col">
        {/* 顶部导航栏 */}
        <header className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
          <h1 className="text-2xl font-bold text-orange-500">文件管理</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button variant={storageMode === 'local' ? 'default' : 'outline'} size="sm" onClick={() => setStorageMode('local')} className={storageMode === 'local' ? 'bg-orange-500' : 'border-slate-600 text-slate-300'}>
                <Database className="w-4 h-4 mr-2" />
                本地存储
              </Button>
              <Button variant={storageMode === 'cloud' ? 'default' : 'outline'} size="sm" onClick={() => setStorageMode('cloud')} className={storageMode === 'cloud' ? 'bg-orange-500' : 'border-slate-600 text-slate-300'}>
                <Cloud className="w-4 h-4 mr-2" />
                云端存储
              </Button>
            </div>
          </div>
        </header>

        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          {/* 存储统计 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="bg-blue-500 p-3 rounded-lg mr-4">
                    <Folder className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">文件总数</div>
                    <div className="text-2xl font-bold">{stats.count}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="bg-green-500 p-3 rounded-lg mr-4">
                    <HardDrive className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">存储空间</div>
                    <div className="text-2xl font-bold">{stats.totalSizeFormatted}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="bg-orange-500 p-3 rounded-lg mr-4">
                    {storageMode === 'local' ? <Database className="w-6 h-6 text-white" /> : <Cloud className="w-6 h-6 text-white" />}
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">存储模式</div>
                    <div className="text-lg font-bold">
                      {storageMode === 'local' ? '本地存储' : '云端存储'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 文件管理器 */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Folder className="w-5 h-5 mr-2 text-orange-500" />
                文件管理器
              </CardTitle>
            </CardHeader>
            <CardContent>
              {storageMode === 'local' ? <FileManager onFileSelect={handleFileSelect} multiSelect={false} maxFiles={1} /> : <div className="text-center py-12">
                  <Cloud className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-white mb-2">云端存储功能</h3>
                  <p className="text-slate-400 mb-6">
                    云端存储功能正在开发中，敬请期待
                  </p>
                  <Button onClick={() => setStorageMode('local')} className="bg-orange-500 hover:bg-orange-600">
                    切换到本地存储
                  </Button>
                </div>}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>;
}