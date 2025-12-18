// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Card, CardContent, Button } from '@/components/ui';
// @ts-ignore;
import { X, Download, Eye, Play, Pause, Volume2, FileText, Image, Video, Music, File, Maximize2, RotateCw, ExternalLink, Share2, Copy, Edit, Trash2, Info, Calendar, HardDrive, Tag } from 'lucide-react';

export function FilePreview({
  file,
  onClose,
  showControls = true,
  allowEdit = false
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pdfPage, setPdfPage] = useState(1);
  const [pdfTotalPages, setPdfTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  if (!file) return null;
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
  const Icon = getFileIcon(file.type);
  useEffect(() => {
    // 重置状态
    setIsPlaying(false);
    setRotation(0);
    setZoom(1);
    setPdfPage(1);
    setError(null);
  }, [file]);
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = file.preview || file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: file.name,
        url: file.url
      });
    } else {
      navigator.clipboard.writeText(file.url);
      alert('文件链接已复制到剪贴板');
    }
  };
  const handleCopyLink = () => {
    navigator.clipboard.writeText(file.url);
    alert('文件链接已复制到剪贴板');
  };
  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };
  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };
  const handleZoom = delta => {
    setZoom(prev => Math.max(0.5, Math.min(3, prev + delta)));
  };
  const handlePdfPageChange = delta => {
    setPdfPage(prev => Math.max(1, Math.min(pdfTotalPages, prev + delta)));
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
  const getFileExtension = filename => {
    return filename.split('.').pop().toLowerCase();
  };
  const renderPreview = () => {
    const extension = getFileExtension(file.name);
    if (error) {
      return <div className="flex flex-col items-center justify-center space-y-4 p-8">
          <div className="w-16 h-16 bg-red-500 bg-opacity-20 rounded-full flex items-center justify-center">
            <X className="w-8 h-8 text-red-500" />
          </div>
          <div className="text-center">
            <h3 className="text-white text-lg font-medium mb-2">预览失败</h3>
            <p className="text-slate-400 text-sm mb-4">{error}</p>
            <Button onClick={handleDownload} className="bg-orange-500 hover:bg-orange-600">
              <Download className="w-4 h-4 mr-2" />
              下载文件
            </Button>
          </div>
        </div>;
    }
    switch (file.type) {
      case 'image':
        return <div className="relative flex items-center justify-center">
            <img src={file.preview || file.url} alt={file.name} className={`max-w-full max-h-full object-contain transition-all duration-300 ${isFullscreen ? 'cursor-move' : 'cursor-pointer'}`} style={{
            transform: `rotate(${rotation}deg) scale(${zoom})`
          }} onClick={handleFullscreen} onError={() => setError('图片加载失败')} />
            {showControls && <div className="absolute bottom-4 left-4 right-4 flex justify-center space-x-2">
                <Button size="sm" onClick={handleRotate} className="bg-slate-800 bg-opacity-80 hover:bg-slate-700">
                  <RotateCw className="w-4 h-4" />
                </Button>
                <Button size="sm" onClick={() => handleZoom(-0.1)} className="bg-slate-800 bg-opacity-80 hover:bg-slate-700">
                  <span className="text-xs">缩小</span>
                </Button>
                <Button size="sm" onClick={() => handleZoom(0.1)} className="bg-slate-800 bg-opacity-80 hover:bg-slate-700">
                  <span className="text-xs">放大</span>
                </Button>
                <Button size="sm" onClick={handleFullscreen} className="bg-slate-800 bg-opacity-80 hover:bg-slate-700">
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>}
          </div>;
      case 'video':
        return <div className="relative flex items-center justify-center">
            <video src={file.preview || file.url} controls className="max-w-full max-h-full" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onError={() => setError('视频加载失败')}>
              您的浏览器不支持视频播放
            </video>
          </div>;
      case 'audio':
        return <div className="flex flex-col items-center justify-center space-y-6 p-8">
            <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center">
              <Music className="w-16 h-16 text-purple-500" />
            </div>
            <div className="text-center">
              <h3 className="text-white text-lg font-medium mb-2">{file.name}</h3>
              <p className="text-slate-400 text-sm mb-4">
                音频文件 • {formatFileSize(file.size)}
              </p>
              <audio src={file.preview || file.url} controls className="w-full max-w-md" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onError={() => setError('音频加载失败')}>
                您的浏览器不支持音频播放
              </audio>
            </div>
          </div>;
      case 'document':
        // 根据文件扩展名提供不同的预览
        if (extension === 'pdf') {
          return <div className="flex flex-col items-center justify-center space-y-6 p-8">
              <div className="w-32 h-32 bg-red-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <FileText className="w-16 h-16 text-red-500" />
              </div>
              <div className="text-center">
                <h3 className="text-white text-lg font-medium mb-2">{file.name}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  PDF文档 • {formatFileSize(file.size)}
                </p>
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <Button size="sm" onClick={() => handlePdfPageChange(-1)} disabled={pdfPage <= 1} variant="outline" className="border-slate-600 text-slate-300">
                    上一页
                  </Button>
                  <span className="text-white text-sm">
                    第 {pdfPage} 页，共 {pdfTotalPages} 页
                  </span>
                  <Button size="sm" onClick={() => handlePdfPageChange(1)} disabled={pdfPage >= pdfTotalPages} variant="outline" className="border-slate-600 text-slate-300">
                    下一页
                  </Button>
                </div>
                <div className="flex space-x-3">
                  <Button onClick={handleDownload} className="bg-orange-500 hover:bg-orange-600">
                    <Download className="w-4 h-4 mr-2" />
                    下载PDF
                  </Button>
                  <Button onClick={() => window.open(file.url, '_blank')} variant="outline" className="border-slate-600 text-slate-300">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    在新窗口打开
                  </Button>
                </div>
              </div>
            </div>;
        } else if (['doc', 'docx'].includes(extension)) {
          return <div className="flex flex-col items-center justify-center space-y-6 p-8">
              <div className="w-32 h-32 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <FileText className="w-16 h-16 text-blue-500" />
              </div>
              <div className="text-center">
                <h3 className="text-white text-lg font-medium mb-2">{file.name}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Word文档 • {formatFileSize(file.size)}
                </p>
                <div className="bg-slate-700 rounded-lg p-4 mb-4 max-w-md">
                  <p className="text-slate-300 text-sm">
                    这是一个Word文档，需要下载后使用Microsoft Word或其他兼容软件打开查看。
                  </p>
                </div>
                <div className="flex space-x-3">
                  <Button onClick={handleDownload} className="bg-orange-500 hover:bg-orange-600">
                    <Download className="w-4 h-4 mr-2" />
                    下载Word文档
                  </Button>
                  <Button onClick={() => window.open(`https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(file.url)}`, '_blank')} variant="outline" className="border-slate-600 text-slate-300">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    在线预览
                  </Button>
                </div>
              </div>
            </div>;
        } else if (['xls', 'xlsx'].includes(extension)) {
          return <div className="flex flex-col items-center justify-center space-y-6 p-8">
              <div className="w-32 h-32 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <FileText className="w-16 h-16 text-green-500" />
              </div>
              <div className="text-center">
                <h3 className="text-white text-lg font-medium mb-2">{file.name}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Excel表格 • {formatFileSize(file.size)}
                </p>
                <div className="bg-slate-700 rounded-lg p-4 mb-4 max-w-md">
                  <p className="text-slate-300 text-sm">
                    这是一个Excel表格文件，需要下载后使用Microsoft Excel或其他兼容软件打开查看。
                  </p>
                </div>
                <div className="flex space-x-3">
                  <Button onClick={handleDownload} className="bg-orange-500 hover:bg-orange-600">
                    <Download className="w-4 h-4 mr-2" />
                    下载Excel文件
                  </Button>
                  <Button onClick={() => window.open(`https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(file.url)}`, '_blank')} variant="outline" className="border-slate-600 text-slate-300">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    在线预览
                  </Button>
                </div>
              </div>
            </div>;
        } else if (['ppt', 'pptx'].includes(extension)) {
          return <div className="flex flex-col items-center justify-center space-y-6 p-8">
              <div className="w-32 h-32 bg-orange-500 bg-opacity-20 rounded-lg flex items-center justify-center">
                <FileText className="w-16 h-16 text-orange-500" />
              </div>
              <div className="text-center">
                <h3 className="text-white text-lg font-medium mb-2">{file.name}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  PowerPoint演示文稿 • {formatFileSize(file.size)}
                </p>
                <div className="bg-slate-700 rounded-lg p-4 mb-4 max-w-md">
                  <p className="text-slate-300 text-sm">
                    这是一个PowerPoint演示文稿，需要下载后使用Microsoft PowerPoint或其他兼容软件打开查看。
                  </p>
                </div>
                <div className="flex space-x-3">
                  <Button onClick={handleDownload} className="bg-orange-500 hover:bg-orange-600">
                    <Download className="w-4 h-4 mr-2" />
                    下载PPT文件
                  </Button>
                  <Button onClick={() => window.open(`https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(file.url)}`, '_blank')} variant="outline" className="border-slate-600 text-slate-300">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    在线预览
                  </Button>
                </div>
              </div>
            </div>;
        } else {
          return <div className="flex flex-col items-center justify-center space-y-6 p-8">
              <div className="w-32 h-32 bg-slate-700 rounded-lg flex items-center justify-center">
                <FileText className="w-16 h-16 text-orange-500" />
              </div>
              <div className="text-center">
                <h3 className="text-white text-lg font-medium mb-2">{file.name}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  文档文件 • {formatFileSize(file.size)}
                </p>
                <div className="flex space-x-3">
                  <Button onClick={handleDownload} className="bg-orange-500 hover:bg-orange-600">
                    <Download className="w-4 h-4 mr-2" />
                    下载文件
                  </Button>
                  {file.url && <Button onClick={() => window.open(file.url, '_blank')} variant="outline" className="border-slate-600 text-slate-300">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      在新窗口打开
                    </Button>}
                </div>
              </div>
            </div>;
        }
      default:
        return <div className="flex flex-col items-center justify-center space-y-6 p-8">
            <div className="w-32 h-32 bg-slate-700 rounded-lg flex items-center justify-center">
              <File className="w-16 h-16 text-slate-500" />
            </div>
            <div className="text-center">
              <h3 className="text-white text-lg font-medium mb-2">{file.name}</h3>
              <p className="text-slate-400 text-sm mb-4">
                未知文件类型 • {formatFileSize(file.size)}
              </p>
              <Button onClick={handleDownload} className="bg-orange-500 hover:bg-orange-600">
                <Download className="w-4 h-4 mr-2" />
                下载文件
              </Button>
            </div>
          </div>;
    }
  };
  return <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <Card className="bg-slate-800 border-slate-700 w-full h-full max-w-6xl max-h-screen flex flex-col">
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-lg ${file.type === 'image' ? 'bg-green-500 bg-opacity-20' : file.type === 'video' ? 'bg-blue-500 bg-opacity-20' : file.type === 'audio' ? 'bg-purple-500 bg-opacity-20' : file.type === 'document' ? 'bg-orange-500 bg-opacity-20' : 'bg-slate-500 bg-opacity-20'} flex items-center justify-center`}>
              <Icon className={`w-4 h-4 ${file.type === 'image' ? 'text-green-500' : file.type === 'video' ? 'text-blue-500' : file.type === 'audio' ? 'text-purple-500' : file.type === 'document' ? 'text-orange-500' : 'text-slate-500'}`} />
            </div>
            <div>
              <h3 className="text-white font-medium">{file.name}</h3>
              <div className="flex items-center space-x-3 text-sm text-slate-400">
                <span>{formatFileSize(file.size)}</span>
                <span>•</span>
                <span>{file.type}</span>
                {file.createdAt && <>
                    <span>•</span>
                    <span>{formatDate(file.createdAt)}</span>
                  </>}
              </div>
            </div>
          </div>
          
          {showControls && <div className="flex items-center space-x-2">
              <Button size="sm" onClick={handleCopyLink} variant="outline" className="border-slate-600 text-slate-300">
                <Copy className="w-4 h-4" />
              </Button>
              <Button size="sm" onClick={handleShare} variant="outline" className="border-slate-600 text-slate-300">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button size="sm" onClick={handleDownload} variant="outline" className="border-slate-600 text-slate-300">
                <Download className="w-4 h-4" />
              </Button>
              {allowEdit && <Button size="sm" variant="outline" className="border-slate-600 text-slate-300">
                  <Edit className="w-4 h-4" />
                </Button>}
              <Button size="sm" onClick={onClose} variant="outline" className="border-slate-600 text-slate-300">
                <X className="w-4 h-4" />
              </Button>
            </div>}
        </div>

        {/* 文件信息栏 */}
        <div className="flex items-center space-x-6 px-4 py-2 border-b border-slate-700 bg-slate-800 bg-opacity-50">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <HardDrive className="w-4 h-4" />
            <span>{formatFileSize(file.size)}</span>
          </div>
          {file.createdAt && <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Calendar className="w-4 h-4" />
              <span>创建于 {formatDate(file.createdAt)}</span>
            </div>}
          {file.modifiedAt && <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Edit className="w-4 h-4" />
              <span>修改于 {formatDate(file.modifiedAt)}</span>
            </div>}
          {file.tags && file.tags.length > 0 && <div className="flex items-center space-x-2 text-sm text-slate-400">
              <Tag className="w-4 h-4" />
              <span>{file.tags.join(', ')}</span>
            </div>}
        </div>

        {/* 预览内容 */}
        <div className="flex-1 overflow-hidden flex items-center justify-center p-4">
          {renderPreview()}
        </div>
      </Card>
    </div>;
}