// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle, Input, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Search, Filter, Grid, List, Upload, FolderOpen, Image, Video, Music, FileText, File, Download, Trash2, Eye, Edit, Calendar, SortAsc, SortDesc, Copy, Move, Tag, MoreHorizontal, Folder, Star, Clock, HardDrive } from 'lucide-react';

// @ts-ignore;
import { FileUpload } from './FileUpload';
// @ts-ignore;
import { FilePreview } from './FilePreview';
export function FileManager({
  onFileSelect,
  multiSelect = false,
  maxSelection = 10,
  showUpload = true,
  showActions = true
}) {
  const [files, setFiles] = useState([]);
  const [filteredFiles, setFilteredFiles] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterDate, setFilterDate] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showBatchActions, setShowBatchActions] = useState(false);
  const [currentFolder, setCurrentFolder] = useState('root');
  const [folders, setFolders] = useState([{
    id: 'root',
    name: '根目录',
    path: '/'
  }, {
    id: 'images',
    name: '图片',
    path: '/images'
  }, {
    id: 'videos',
    name: '视频',
    path: '/videos'
  }, {
    id: 'documents',
    name: '文档',
    path: '/documents'
  }, {
    id: 'audio',
    name: '音频',
    path: '/audio'
  }]);

  // 模拟加载文件数据
  useEffect(() => {
    loadFiles();
  }, []);
  useEffect(() => {
    filterAndSortFiles();
  }, [files, searchTerm, filterType, filterDate, sortBy, sortOrder, currentFolder]);
  useEffect(() => {
    setShowBatchActions(selectedFiles.length > 0);
  }, [selectedFiles]);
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
      }, {
        id: 6,
        name: 'data-analysis.xlsx',
        type: 'document',
        size: 3 * 1024 * 1024,
        url: 'https://example.com/data.xlsx',
        createdAt: '2025-01-10T16:20:00Z',
        modifiedAt: '2025-01-10T16:20:00Z',
        tags: ['data', 'analysis'],
        folder: 'documents',
        starred: false,
        description: '数据分析表格'
      }];
      setFiles(mockFiles);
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
      filtered = filtered.filter(file => file.folder === currentFolder);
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
  if (showUploadModal) {
    return <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">上传文件</h2>
          <Button onClick={() => setShowUploadModal(false)} variant="outline" className="border-slate-600 text-slate-300">
            返回文件管理
          </Button>
        </div>
        <FileUpload onFilesChange={handleUploadComplete} maxFiles={50} maxSize={100 * 1024 * 1024} multiple={true} />
      </div>;
  }
  return <div className="p-6 space-y-6">
      {/* 头部操作栏 */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">文件管理</h2>
        <div className="flex items-center space-x-3">
          {showUpload && <Button onClick={() => setShowUploadModal(true)} className="bg-orange-500 hover:bg-orange-600">
              <Upload className="w-4 h-4 mr-2" />
              上传文件
            </Button>}
        </div>
      </div>

      {/* 文件夹导航 */}
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" onClick={() => setCurrentFolder('root')} className={`text-slate-300 hover:text-white ${currentFolder === 'root' ? 'text-orange-500' : ''}`}>
          <Folder className="w-4 h-4 mr-1" />
          根目录
        </Button>
        {folders.filter(folder => folder.id !== 'root').map(folder => <Button key={folder.id} variant="ghost" size="sm" onClick={() => setCurrentFolder(folder.id)} className={`text-slate-300 hover:text-white ${currentFolder === folder.id ? 'text-orange-500' : ''}`}>
            <Folder className="w-4 h-4 mr-1" />
            {folder.name}
          </Button>)}
      </div>

      {/* 搜索和过滤 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* 搜索 */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder="搜索文件名、标签或描述..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="pl-10 bg-slate-700 text-white border-slate-600" />
              </div>
            </div>

            {/* 过滤器 */}
            <div className="flex items-center space-x-3">
              <Select value={filterType} onValueChange={setFilterType}>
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

              <Select value={filterDate} onValueChange={setFilterDate}>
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

              <Select value={`${sortBy}-${sortOrder}`} onValueChange={value => {
              const [sort, order] = value.split('-');
              setSortBy(sort);
              setSortOrder(order);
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

              <div className="flex bg-slate-700 rounded-lg p-1">
                <Button size="sm" onClick={() => setViewMode('grid')} variant={viewMode === 'grid' ? 'default' : 'ghost'} className={viewMode === 'grid' ? 'bg-orange-500' : 'text-slate-400'}>
                  <Grid className="w-4 h-4" />
                </Button>
                <Button size="sm" onClick={() => setViewMode('list')} variant={viewMode === 'list' ? 'default' : 'ghost'} className={viewMode === 'list' ? 'bg-orange-500' : 'text-slate-400'}>
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 批量操作栏 */}
      {showBatchActions && <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-white">已选择 {selectedFiles.length} 个文件</span>
                <Button size="sm" onClick={handleSelectAll} variant="outline" className="border-slate-600 text-slate-300">
                  {selectedFiles.length === filteredFiles.length ? '取消全选' : '全选'}
                </Button>
              </div>
              <div className="flex items-center space-x-2">
                <Select onValueChange={value => handleMoveFiles(selectedFiles, value)}>
                  <SelectTrigger className="bg-slate-700 text-white border-slate-600 w-32">
                    <SelectValue placeholder="移动到..." />
                  </SelectTrigger>
                  <SelectContent>
                    {folders.map(folder => <SelectItem key={folder.id} value={folder.id}>
                        {folder.name}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
                <Button size="sm" onClick={() => handleDeleteFiles(selectedFiles)} variant="outline" className="border-red-600 text-red-400 hover:bg-red-600 hover:text-white">
                  <Trash2 className="w-4 h-4 mr-1" />
                  删除
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>}

      {/* 文件统计 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <p className="text-slate-400">
            共 {filteredFiles.length} 个文件
            {selectedFiles.length > 0 && ` • 已选择 ${selectedFiles.length} 个`}
          </p>
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <HardDrive className="w-4 h-4" />
            <span>总大小: {formatFileSize(filteredFiles.reduce((total, file) => total + file.size, 0))}</span>
          </div>
        </div>
        {selectedFiles.length > 0 && onFileSelect && <Button onClick={() => {
        const selected = files.filter(file => selectedFiles.includes(file.id));
        onFileSelect(multiSelect ? selected : selected[0]);
      }} className="bg-green-500 hover:bg-green-600">
            确认选择 ({selectedFiles.length})
          </Button>}
      </div>

      {/* 加载状态 */}
      {isLoading && <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
          <span className="ml-3 text-slate-400">加载中...</span>
        </div>}

      {/* 文件列表 */}
      {!isLoading && <>
          {viewMode === 'grid' ? <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {filteredFiles.map(file => {
          const Icon = getFileIcon(file.type);
          const isSelected = selectedFiles.includes(file.id);
          return <Card key={file.id} className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:border-orange-500 ${isSelected ? 'border-orange-500 ring-2 ring-orange-500 ring-opacity-50' : ''}`} onClick={() => handleFileSelect(file)}>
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
                    setPreviewFile(file);
                  }} variant="ghost" className="text-slate-400 hover:text-white p-1">
                            <Eye className="w-3 h-3" />
                          </Button>
                          {showActions && <Button size="sm" onClick={e => {
                    e.stopPropagation();
                    handleToggleStar(file.id);
                  }} variant="ghost" className="text-slate-400 hover:text-yellow-500 p-1">
                            <Star className={`w-3 h-3 ${file.starred ? 'text-yellow-500 fill-current' : ''}`} />
                          </Button>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>;
        })}
            </div> : <div className="space-y-2">
              {filteredFiles.map(file => {
          const Icon = getFileIcon(file.type);
          const isSelected = selectedFiles.includes(file.id);
          return <Card key={file.id} className={`bg-slate-800 border-slate-700 cursor-pointer transition-all hover:border-orange-500 ${isSelected ? 'border-orange-500 ring-2 ring-orange-500 ring-opacity-50' : ''}`} onClick={() => handleFileSelect(file)}>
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
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Button size="sm" onClick={e => {
                    e.stopPropagation();
                    setPreviewFile(file);
                  }} variant="ghost" className="text-slate-400 hover:text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                          {showActions && <>
                              <Button size="sm" onClick={e => {
                      e.stopPropagation();
                      handleToggleStar(file.id);
                    }} variant="ghost" className="text-slate-400 hover:text-yellow-500">
                              <Star className={`w-4 h-4 ${file.starred ? 'text-yellow-500 fill-current' : ''}`} />
                            </Button>
                            <Button size="sm" onClick={e => {
                      e.stopPropagation();
                      // 复制文件链接
                      navigator.clipboard.writeText(file.url);
                    }} variant="ghost" className="text-slate-400 hover:text-white">
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button size="sm" onClick={e => {
                      e.stopPropagation();
                      handleDeleteFiles([file.id]);
                    }} variant="ghost" className="text-slate-400 hover:text-red-500">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                            <Button size="sm" onClick={e => {
                      e.stopPropagation();
                      // 下载文件
                      const link = document.createElement('a');
                      link.href = file.url;
                      link.download = file.name;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }} variant="ghost" className="text-slate-400 hover:text-white">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                            </>}
                        </div>
                      </div>
                    </CardContent>
                  </Card>;
        })}
            </div>}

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