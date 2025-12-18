// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { FolderOpen, Upload, X } from 'lucide-react';

// @ts-ignore;
import { FileUpload } from './FileUpload';
// @ts-ignore;
import { FilePreview } from './FilePreview';
// @ts-ignore;
import { MediaLibraryHeader } from './MediaLibraryHeader';
// @ts-ignore;
import { MediaLibraryFilters } from './MediaLibraryFilters';
// @ts-ignore;
import { MediaLibraryStats } from './MediaLibraryStats';
// @ts-ignore;
import { MediaLibraryGrid } from './MediaLibraryGrid';
// @ts-ignore;
import { MediaLibraryList } from './MediaLibraryList';
// @ts-ignore;
import { MediaLibraryBatchActions } from './MediaLibraryBatchActions';
// @ts-ignore;
import { MediaLibraryFolders } from './MediaLibraryFolders';
export function MediaLibrary({
  onFileSelect,
  multiSelect = false,
  maxSelection = 10,
  showUpload = true,
  showActions = true,
  viewMode: initialViewMode = 'grid'
}) {
  const [files, setFiles] = useState([]);
  const [filteredFiles, setFilteredFiles] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [viewMode, setViewMode] = useState(initialViewMode);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [filterFolder, setFilterFolder] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentFolder, setCurrentFolder] = useState('root');
  const [folders, setFolders] = useState([{
    id: 'root',
    name: '全部文件',
    path: '/',
    count: 0
  }, {
    id: 'images',
    name: '图片',
    path: '/images',
    count: 0
  }, {
    id: 'videos',
    name: '视频',
    path: '/videos',
    count: 0
  }, {
    id: 'documents',
    name: '文档',
    path: '/documents',
    count: 0
  }, {
    id: 'audio',
    name: '音频',
    path: '/audio',
    count: 0
  }, {
    id: 'favorites',
    name: '收藏夹',
    path: '/favorites',
    count: 0
  }, {
    id: 'recent',
    name: '最近使用',
    path: '/recent',
    count: 0
  }]);

  // 模拟加载文件数据
  useEffect(() => {
    loadFiles();
  }, []);
  useEffect(() => {
    filterAndSortFiles();
  }, [files, searchTerm, filterType, filterDate, filterFolder, sortBy, sortOrder, currentFolder]);
  const loadFiles = async () => {
    setIsLoading(true);
    try {
      // 模拟从API加载文件
      const mockFiles = [{
        id: 1,
        name: 'hero-image.jpg',
        type: 'image',
        size: 1024 * 1024,
        url: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=300&fit=crop',
        createdAt: '2025-01-15T10:30:00Z',
        modifiedAt: '2025-01-15T10:30:00Z',
        tags: ['hero', 'banner'],
        folder: 'images',
        starred: true,
        description: '首页横幅图片'
      }, {
        id: 2,
        name: 'intro-video.mp4',
        type: 'video',
        size: 50 * 1024 * 1024,
        url: 'https://example.com/video.mp4',
        createdAt: '2025-01-14T15:20:00Z',
        modifiedAt: '2025-01-14T15:20:00Z',
        tags: ['intro', 'video'],
        folder: 'videos',
        starred: false,
        description: '介绍视频'
      }, {
        id: 3,
        name: 'background-music.mp3',
        type: 'audio',
        size: 5 * 1024 * 1024,
        url: 'https://example.com/audio.mp3',
        createdAt: '2025-01-13T09:15:00Z',
        modifiedAt: '2025-01-13T09:15:00Z',
        tags: ['music', 'background'],
        folder: 'audio',
        starred: false,
        description: '背景音乐'
      }, {
        id: 4,
        name: 'story-document.pdf',
        type: 'document',
        size: 2 * 1024 * 1024,
        url: 'https://example.com/document.pdf',
        createdAt: '2025-01-12T14:45:00Z',
        modifiedAt: '2025-01-12T14:45:00Z',
        tags: ['document', 'story'],
        folder: 'documents',
        starred: true,
        description: '故事文档'
      }, {
        id: 5,
        name: 'presentation.pptx',
        type: 'document',
        size: 8 * 1024 * 1024,
        url: 'https://example.com/presentation.pptx',
        createdAt: '2025-01-11T11:30:00Z',
        modifiedAt: '2025-01-11T11:30:00Z',
        tags: ['presentation', 'slides'],
        folder: 'documents',
        starred: false,
        description: '演示文稿'
      }];
      setFiles(mockFiles);

      // 更新文件夹统计
      const folderStats = {
        root: mockFiles.length,
        images: mockFiles.filter(f => f.type === 'image').length,
        videos: mockFiles.filter(f => f.type === 'video').length,
        documents: mockFiles.filter(f => f.type === 'document').length,
        audio: mockFiles.filter(f => f.type === 'audio').length,
        favorites: mockFiles.filter(f => f.starred).length,
        recent: mockFiles.filter(f => {
          const fileDate = new Date(f.createdAt);
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          return fileDate > weekAgo;
        }).length
      };
      setFolders(prev => prev.map(folder => ({
        ...folder,
        count: folderStats[folder.id] || 0
      })));
    } catch (error) {
      console.error('加载文件失败:', error);
    } finally {
      setIsLoading(false);
    }
  };
  const filterAndSortFiles = () => {
    let filtered = files;

    // 文件夹过滤
    if (currentFolder !== 'root') {
      if (currentFolder === 'favorites') {
        filtered = filtered.filter(file => file.starred);
      } else if (currentFolder === 'recent') {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        filtered = filtered.filter(file => new Date(file.createdAt) > weekAgo);
      } else {
        filtered = filtered.filter(file => file.folder === currentFolder);
      }
    }

    // 搜索过滤
    if (searchTerm) {
      filtered = filtered.filter(file => file.name.toLowerCase().includes(searchTerm.toLowerCase()) || file.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) || file.description?.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    // 类型过滤
    if (filterType !== 'all') {
      filtered = filtered.filter(file => file.type === filterType);
    }

    // 日期过滤
    if (filterDate !== 'all') {
      const now = new Date();
      const filterDateObj = new Date();
      switch (filterDate) {
        case 'today':
          filterDateObj.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDateObj.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDateObj.setMonth(now.getMonth() - 1);
          break;
        case 'year':
          filterDateObj.setFullYear(now.getFullYear() - 1);
          break;
      }
      if (filterDate !== 'all') {
        filtered = filtered.filter(file => new Date(file.createdAt) >= filterDateObj);
      }
    }

    // 排序
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'size':
          comparison = a.size - b.size;
          break;
        case 'date':
          comparison = new Date(a.createdAt) - new Date(b.createdAt);
          break;
        case 'modified':
          comparison = new Date(a.modifiedAt) - new Date(b.modifiedAt);
          break;
        case 'type':
          comparison = a.type.localeCompare(b.type);
          break;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });
    setFilteredFiles(filtered);
  };
  const handleFileSelect = file => {
    if (multiSelect) {
      const newSelection = selectedFiles.includes(file.id) ? selectedFiles.filter(id => id !== file.id) : [...selectedFiles, file.id];
      if (newSelection.length <= maxSelection) {
        setSelectedFiles(newSelection);
      }
    } else {
      setSelectedFiles([file.id]);
      onFileSelect && onFileSelect(file);
    }
  };
  const handleSelectAll = () => {
    if (selectedFiles.length === filteredFiles.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(filteredFiles.map(file => file.id));
    }
  };
  const handleUploadComplete = newFiles => {
    const uploadedFiles = newFiles.map(fileItem => ({
      id: Date.now() + Math.random(),
      name: fileItem.file.name,
      type: fileItem.type,
      size: fileItem.file.size,
      url: fileItem.preview,
      createdAt: new Date().toISOString(),
      modifiedAt: new Date().toISOString(),
      tags: [],
      folder: currentFolder === 'root' ? 'images' : currentFolder,
      starred: false,
      description: ''
    }));
    setFiles(prev => [...uploadedFiles, ...prev]);
    setShowUploadModal(false);
  };
  const handleDeleteFiles = fileIds => {
    if (window.confirm(`确定要删除选中的 ${fileIds.length} 个文件吗？`)) {
      setFiles(prev => prev.filter(file => !fileIds.includes(file.id)));
      setSelectedFiles(prev => prev.filter(id => !fileIds.includes(id)));
    }
  };
  const handleToggleStar = fileId => {
    setFiles(prev => prev.map(file => file.id === fileId ? {
      ...file,
      starred: !file.starred
    } : file));
  };
  const handleMoveFiles = (fileIds, targetFolder) => {
    setFiles(prev => prev.map(file => fileIds.includes(file.id) ? {
      ...file,
      folder: targetFolder,
      modifiedAt: new Date().toISOString()
    } : file));
    setSelectedFiles([]);
  };
  const handleCopyLinks = fileIds => {
    const selected = files.filter(file => fileIds.includes(file.id));
    const links = selected.map(file => file.url).join('\n');
    navigator.clipboard.writeText(links);
    alert(`已复制 ${selected.length} 个文件链接到剪贴板`);
  };
  const handleDownloadFiles = fileIds => {
    const selected = files.filter(file => fileIds.includes(file.id));
    selected.forEach(file => {
      const link = document.createElement('a');
      link.href = file.url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };
  const handleTagFiles = fileIds => {
    const tags = prompt('请输入标签（用逗号分隔）:');
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      setFiles(prev => prev.map(file => fileIds.includes(file.id) ? {
        ...file,
        tags: [...new Set([...file.tags, ...tagArray])]
      } : file));
    }
  };
  const getFileStats = () => {
    const thisMonth = files.filter(file => {
      const fileDate = new Date(file.createdAt);
      const thisMonth = new Date();
      return fileDate.getMonth() === thisMonth.getMonth() && fileDate.getFullYear() === thisMonth.getFullYear();
    }).length;
    return {
      thisMonth
    };
  };
  const totalSize = filteredFiles.reduce((total, file) => total + file.size, 0);
  if (showUploadModal) {
    return <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">上传文件</h2>
          <Button onClick={() => setShowUploadModal(false)} variant="outline" className="border-slate-600 text-slate-300">
            返回媒体库
          </Button>
        </div>
        <FileUpload onFilesChange={handleUploadComplete} maxFiles={50} maxSize={100 * 1024 * 1024} multiple={true} autoUpload={false} />
      </div>;
  }
  return <div className="p-6 space-y-6">
      {/* 头部 */}
      <MediaLibraryHeader title="媒体库" onUpload={() => setShowUploadModal(true)} viewMode={viewMode} onViewModeChange={setViewMode} showUpload={showUpload} showViewToggle={true} />

      {/* 文件夹导航 */}
      <MediaLibraryFolders folders={folders} currentFolder={currentFolder} onFolderChange={setCurrentFolder} showStats={true} />

      {/* 搜索和过滤 */}
      <MediaLibraryFilters searchTerm={searchTerm} onSearchChange={setSearchTerm} filterType={filterType} onFilterTypeChange={setFilterType} filterDate={filterDate} onFilterDateChange={setFilterDate} filterFolder={filterFolder} onFilterFolderChange={setFilterFolder} sortBy={sortBy} onSortByChange={setSortBy} sortOrder={sortOrder} onSortOrderChange={setSortOrder} folders={folders} />

      {/* 统计信息 */}
      <MediaLibraryStats totalFiles={filteredFiles.length} totalSize={totalSize} selectedCount={selectedFiles.length} fileStats={getFileStats()} showSelection={true} />

      {/* 批量操作 */}
      <MediaLibraryBatchActions selectedFiles={selectedFiles} totalFiles={filteredFiles.length} onSelectAll={handleSelectAll} onClearSelection={() => setSelectedFiles([])} onDelete={() => handleDeleteFiles(selectedFiles)} onMove={handleMoveFiles} onDownload={() => handleDownloadFiles(selectedFiles)} onToggleStar={() => selectedFiles.forEach(id => handleToggleStar(id))} onCopy={() => handleCopyLinks(selectedFiles)} onTag={() => handleTagFiles(selectedFiles)} folders={folders} />

      {/* 文件列表 */}
      {isLoading ? <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          <span className="ml-3 text-slate-400">加载中...</span>
        </div> : <>
          {viewMode === 'grid' ? <MediaLibraryGrid files={filteredFiles} selectedFiles={selectedFiles} onFileSelect={handleFileSelect} onFilePreview={setPreviewFile} onFileStar={handleToggleStar} onFileDownload={(url, name) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }} onFileMore={() => {}} showActions={showActions} /> : <MediaLibraryList files={filteredFiles} selectedFiles={selectedFiles} onFileSelect={handleFileSelect} onFilePreview={setPreviewFile} onFileStar={handleToggleStar} onFileCopy={url => {
        navigator.clipboard.writeText(url);
        alert('文件链接已复制到剪贴板');
      }} onFileDownload={(url, name) => {
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }} onFileDelete={id => handleDeleteFiles([id])} onFileMore={() => {}} showActions={showActions} />}

          {filteredFiles.length === 0 && <div className="text-center py-12">
              <FolderOpen className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-medium text-white mb-2">没有找到文件</h3>
              <p className="text-slate-400 mb-4">
                {searchTerm || filterType !== 'all' || filterDate !== 'all' ? '尝试调整搜索条件或过滤器' : '开始上传您的第一个文件'}
              </p>
              {!searchTerm && filterType === 'all' && filterDate === 'all' && showUpload && <Button onClick={() => setShowUploadModal(true)} className="bg-orange-500 hover:bg-orange-600">
                  <Upload className="w-4 h-4 mr-2" />
                  上传文件
                </Button>}
            </div>}
        </>}

      {/* 文件预览 */}
      {previewFile && <FilePreview file={previewFile} onClose={() => setPreviewFile(null)} />}
    </div>;
}