// @ts-ignore;
import React, { useState, useRef, useCallback } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, Progress } from '@/components/ui';
// @ts-ignore;
import { Upload, X, File, Image, Video, Music, FileText, AlertCircle, Check, Loader2, FolderOpen, Camera, Mic, Pause, Play, RotateCcw, Trash2, Plus } from 'lucide-react';

export function FileUpload({
  onFilesChange,
  maxFiles = 10,
  maxSize = 10 * 1024 * 1024,
  // 10MB
  allowedTypes = ['image/*', 'video/*', 'audio/*', 'application/pdf', '.doc,.docx,.xls,.xlsx,.ppt,.pptx'],
  multiple = true,
  className = '',
  showPreview = true,
  autoUpload = false
}) {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errors, setErrors] = useState([]);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const fileInputRef = useRef(null);
  const dragCounterRef = useRef(0);

  // 文件类型配置
  const fileTypeConfig = {
    image: {
      icon: Image,
      color: 'text-green-500',
      bg: 'bg-green-500 bg-opacity-20',
      accept: 'image/*',
      maxSize: 5 * 1024 * 1024,
      // 5MB
      preview: true,
      extensions: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp']
    },
    video: {
      icon: Video,
      color: 'text-blue-500',
      bg: 'bg-blue-500 bg-opacity-20',
      accept: 'video/*',
      maxSize: 50 * 1024 * 1024,
      // 50MB
      preview: true,
      extensions: ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm', 'mkv']
    },
    audio: {
      icon: Music,
      color: 'text-purple-500',
      bg: 'bg-purple-500 bg-opacity-20',
      accept: 'audio/*',
      maxSize: 20 * 1024 * 1024,
      // 20MB
      preview: true,
      extensions: ['mp3', 'wav', 'aac', 'ogg', 'flac', 'm4a']
    },
    document: {
      icon: FileText,
      color: 'text-orange-500',
      bg: 'bg-orange-500 bg-opacity-20',
      accept: '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx',
      maxSize: 10 * 1024 * 1024,
      // 10MB
      preview: false,
      extensions: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt']
    },
    other: {
      icon: File,
      color: 'text-slate-500',
      bg: 'bg-slate-500 bg-opacity-20',
      accept: '*/*',
      maxSize: maxSize,
      preview: false,
      extensions: []
    }
  };

  // 获取文件类型
  const getFileType = file => {
    const extension = file.name.split('.').pop().toLowerCase();

    // 检查图片类型
    if (fileTypeConfig.image.extensions.includes(extension) || file.type.startsWith('image/')) {
      return 'image';
    }

    // 检查视频类型
    if (fileTypeConfig.video.extensions.includes(extension) || file.type.startsWith('video/')) {
      return 'video';
    }

    // 检查音频类型
    if (fileTypeConfig.audio.extensions.includes(extension) || file.type.startsWith('audio/')) {
      return 'audio';
    }

    // 检查文档类型
    if (fileTypeConfig.document.extensions.includes(extension) || file.type.includes('pdf') || file.type.includes('document') || file.type.includes('spreadsheet') || file.type.includes('presentation')) {
      return 'document';
    }
    return 'other';
  };

  // 格式化文件大小
  const formatFileSize = bytes => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // 验证文件
  const validateFile = file => {
    const fileType = getFileType(file);
    const config = fileTypeConfig[fileType];
    const newErrors = [];

    // 检查文件大小
    if (file.size > config.maxSize) {
      newErrors.push(`${file.name} 超过最大大小限制 (${formatFileSize(config.maxSize)})`);
    }

    // 检查文件类型
    const isAllowed = allowedTypes.some(type => {
      if (type === 'image/*' && file.type.startsWith('image/')) return true;
      if (type === 'video/*' && file.type.startsWith('video/')) return true;
      if (type === 'audio/*' && file.type.startsWith('audio/')) return true;
      if (type.startsWith('.') && file.name.toLowerCase().endsWith(type.toLowerCase())) return true;
      if (type.includes('/') && file.type === type) return true;
      return false;
    });
    if (!isAllowed) {
      newErrors.push(`${file.name} 文件类型不支持`);
    }

    // 检查文件名长度
    if (file.name.length > 255) {
      newErrors.push(`${file.name} 文件名过长`);
    }
    return newErrors;
  };

  // 处理文件选择
  const handleFiles = useCallback(selectedFiles => {
    const newErrors = [];
    const validFiles = [];
    const totalFiles = files.length + selectedFiles.length;
    if (totalFiles > maxFiles) {
      newErrors.push(`最多只能上传 ${maxFiles} 个文件，当前已选择 ${files.length} 个`);
      setErrors(newErrors);
      return;
    }
    Array.from(selectedFiles).forEach(file => {
      const fileErrors = validateFile(file);
      if (fileErrors.length === 0) {
        const fileType = getFileType(file);
        const preview = config.preview && file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
        validFiles.push({
          file,
          id: Date.now() + Math.random(),
          name: file.name,
          size: file.size,
          type: fileType,
          preview,
          uploadProgress: 0,
          status: 'pending',
          speed: 0,
          timeRemaining: 0
        });
      } else {
        newErrors.push(...fileErrors);
      }
    });
    setErrors(newErrors);
    if (validFiles.length > 0) {
      const updatedFiles = [...files, ...validFiles];
      setFiles(updatedFiles);
      onFilesChange && onFilesChange(updatedFiles);

      // 自动上传
      if (autoUpload) {
        simulateUpload(validFiles);
      }
    }
  }, [files, maxFiles, allowedTypes, onFilesChange, autoUpload]);

  // 模拟上传过程
  const simulateUpload = filesToUpload => {
    setUploading(true);
    setUploadProgress(0);
    setIsPaused(false);
    filesToUpload.forEach((fileItem, index) => {
      setTimeout(() => {
        setFiles(prev => prev.map(f => f.id === fileItem.id ? {
          ...f,
          status: 'uploading',
          uploadProgress: 0
        } : f));

        // 模拟上传进度
        const progressInterval = setInterval(() => {
          if (isPaused) return;
          setFiles(prev => prev.map(f => {
            if (f.id === fileItem.id && f.uploadProgress < 100) {
              const newProgress = Math.min(f.uploadProgress + Math.random() * 15, 100);
              const speed = Math.random() * 1024 * 1024; // 随机速度
              const remainingBytes = f.file.size * (1 - newProgress / 100);
              const timeRemaining = remainingBytes / speed;
              if (newProgress === 100) {
                clearInterval(progressInterval);
                return {
                  ...f,
                  uploadProgress: newProgress,
                  status: 'completed',
                  speed: 0,
                  timeRemaining: 0
                };
              }
              return {
                ...f,
                uploadProgress: newProgress,
                speed,
                timeRemaining
              };
            }
            return f;
          }));
        }, 200);
      }, index * 100);
    });

    // 更新总体进度
    const totalProgressInterval = setInterval(() => {
      if (isPaused) return;
      setFiles(prev => {
        const uploadingFiles = prev.filter(f => f.status === 'uploading' || f.status === 'completed');
        const totalProgress = uploadingFiles.reduce((sum, f) => sum + f.uploadProgress, 0) / uploadingFiles.length;
        setUploadProgress(totalProgress);
        if (totalProgress === 100) {
          clearInterval(totalProgressInterval);
          setUploading(false);
        }
        return prev;
      });
    }, 200);
  };

  // 暂停/恢复上传
  const togglePauseUpload = () => {
    setIsPaused(!isPaused);
  };

  // 重试上传
  const retryUpload = fileIds => {
    const filesToRetry = files.filter(f => fileIds.includes(f.id));
    simulateUpload(filesToRetry);
  };

  // 删除文件
  const removeFile = fileId => {
    const updatedFiles = files.filter(f => f.id !== fileId);
    setFiles(updatedFiles);
    onFilesChange && onFilesChange(updatedFiles);
  };

  // 清空所有文件
  const clearAllFiles = () => {
    if (window.confirm('确定要清空所有文件吗？')) {
      setFiles([]);
      setErrors([]);
      setUploadProgress(0);
      onFilesChange && onFilesChange([]);
    }
  };

  // 拖拽事件处理
  const handleDragEnter = e => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current++;
    setIsDragging(true);
  };
  const handleDragLeave = e => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current--;
    if (dragCounterRef.current === 0) {
      setIsDragging(false);
    }
  };
  const handleDragOver = e => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current = 0;
    setIsDragging(false);
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      handleFiles(droppedFiles);
    }
  };

  // 点击上传
  const handleClick = () => {
    fileInputRef.current?.click();
  };
  const handleFileInputChange = e => {
    const selectedFiles = e.target.files;
    if (selectedFiles.length > 0) {
      handleFiles(selectedFiles);
    }
    e.target.value = ''; // 重置input
  };

  // 格式化时间
  const formatTime = seconds => {
    if (seconds < 60) return `${Math.round(seconds)}秒`;
    if (seconds < 3600) return `${Math.round(seconds / 60)}分钟`;
    return `${Math.round(seconds / 3600)}小时`;
  };

  // 格式化速度
  const formatSpeed = bytesPerSecond => {
    if (bytesPerSecond < 1024) return `${bytesPerSecond} B/s`;
    if (bytesPerSecond < 1024 * 1024) return `${(bytesPerSecond / 1024).toFixed(1)} KB/s`;
    return `${(bytesPerSecond / (1024 * 1024)).toFixed(1)} MB/s`;
  };
  return <div className={`space-y-4 ${className}`}>
      {/* 上传区域 */}
      <Card className={`bg-slate-800 border-slate-700 transition-all ${isDragging ? 'border-orange-500 bg-orange-500 bg-opacity-10' : ''}`}>
        <CardContent className="p-6">
          <div onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragOver} onDrop={handleDrop} onClick={handleClick} className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-orange-500 transition-colors">
            <input ref={fileInputRef} type="file" multiple={multiple} accept={allowedTypes.join(',')} onChange={handleFileInputChange} className="hidden" />
            
            <div className="flex flex-col items-center space-y-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${isDragging ? 'bg-orange-500' : 'bg-slate-700'}`}>
                <Upload className={`w-8 h-8 ${isDragging ? 'text-white' : 'text-slate-400'}`} />
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  {isDragging ? '释放文件以上传' : '拖拽文件到此处或点击选择'}
                </h3>
                <p className="text-slate-400 text-sm mb-2">
                  支持批量上传，可同时选择多个文件
                </p>
                <p className="text-slate-500 text-xs">
                  最大文件大小: {formatFileSize(maxSize)} | 最多 {maxFiles} 个文件
                </p>
              </div>

              <div className="flex space-x-3">
                <Button type="button" className="bg-orange-500 hover:bg-orange-600">
                  <FolderOpen className="w-4 h-4 mr-2" />
                  选择文件
                </Button>
                {multiple && <Button type="button" variant="outline" className="border-slate-600 text-slate-300">
                    <Plus className="w-4 h-4 mr-2" />
                    批量选择
                  </Button>}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 错误提示 */}
      {errors.length > 0 && <div className="space-y-2">
          {errors.map((error, index) => <div key={index} className="flex items-center p-3 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg">
              <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
              <span className="text-red-400 text-sm">{error}</span>
            </div>)}
        </div>}

      {/* 文件类型说明 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(fileTypeConfig).slice(0, -1).map(([type, config]) => {
        const Icon = config.icon;
        return <div key={type} className={`p-3 rounded-lg border ${config.bg} border-opacity-30`}>
              <div className="flex items-center space-x-2">
                <Icon className={`w-4 h-4 ${config.color}`} />
                <div>
                  <p className="text-white text-sm font-medium capitalize">
                    {type === 'image' ? '图片' : type === 'video' ? '视频' : type === 'audio' ? '音频' : '文档'}
                  </p>
                  <p className="text-slate-400 text-xs">
                    {formatFileSize(config.maxSize)}
                  </p>
                </div>
              </div>
            </div>;
      })}
      </div>

      {/* 上传进度 */}
      {uploading && <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-medium">上传进度</span>
              <div className="flex items-center space-x-2">
                <span className="text-slate-400 text-sm">{Math.round(uploadProgress)}%</span>
                <Button size="sm" onClick={togglePauseUpload} variant="outline" className="border-slate-600 text-slate-300">
                  {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                </Button>
              </div>
            </div>
            <Progress value={uploadProgress} className="h-2" />
            <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
              <span>正在上传 {files.filter(f => f.status === 'uploading').length} 个文件</span>
              <span>已完成 {files.filter(f => f.status === 'completed').length} 个文件</span>
            </div>
          </CardContent>
        </Card>}

      {/* 文件列表 */}
      {files.length > 0 && <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-white font-medium">已选择文件 ({files.length})</h4>
            <div className="flex items-center space-x-2">
              {!autoUpload && <Button size="sm" onClick={() => simulateUpload(files.filter(f => f.status === 'pending'))} disabled={uploading} className="bg-green-500 hover:bg-green-600">
                  <Upload className="w-4 h-4 mr-2" />
                  开始上传
                </Button>}
              <Button size="sm" onClick={clearAllFiles} variant="outline" className="border-slate-600 text-slate-300">
                <Trash2 className="w-4 h-4 mr-2" />
                清空
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {files.map(fileItem => {
          const config = fileTypeConfig[fileItem.type];
          const Icon = config.icon;
          return <Card key={fileItem.id} className="bg-slate-800 border-slate-700">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      {/* 文件预览/图标 */}
                      <div className={`w-12 h-12 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0`}>
                        {fileItem.preview && showPreview ? <img src={fileItem.preview} alt={fileItem.name} className="w-full h-full object-cover rounded-lg" /> : <Icon className={`w-6 h-6 ${config.color}`} />}
                      </div>
                      
                      {/* 文件信息 */}
                      <div className="flex-1 min-w-0">
                        <h5 className="text-white text-sm font-medium truncate">
                          {fileItem.name}
                        </h5>
                        <p className="text-slate-400 text-xs mb-2">
                          {formatFileSize(fileItem.size)}
                        </p>
                        
                        {/* 上传进度 */}
                        {fileItem.status === 'uploading' && <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-400">上传中...</span>
                              <span className="text-slate-400">{Math.round(fileItem.uploadProgress)}%</span>
                            </div>
                            <Progress value={fileItem.uploadProgress} className="h-1" />
                            {fileItem.speed > 0 && <div className="flex items-center justify-between text-xs text-slate-500">
                                <span>{formatSpeed(fileItem.speed)}</span>
                                <span>剩余 {formatTime(fileItem.timeRemaining)}</span>
                              </div>}
                          </div>}
                        
                        {fileItem.status === 'completed' && <div className="flex items-center text-green-500 text-xs">
                            <Check className="w-3 h-3 mr-1" />
                            上传完成
                          </div>}
                        
                        {fileItem.status === 'error' && <div className="flex items-center text-red-500 text-xs">
                            <AlertCircle className="w-3 h-3 mr-1" />
                            上传失败
                            <Button size="sm" onClick={() => retryUpload([fileItem.id])} variant="ghost" className="text-red-500 hover:text-red-400 ml-2 p-0">
                              <RotateCcw className="w-3 h-3" />
                            </Button>
                          </div>}
                      </div>
                      
                      {/* 删除按钮 */}
                      <button onClick={() => removeFile(fileItem.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </CardContent>
                </Card>;
        })}
          </div>
        </div>}
    </div>;
}