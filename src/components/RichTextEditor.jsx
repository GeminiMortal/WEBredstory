// @ts-ignore;
import React, { useState, useRef } from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, Image, Video, FileText, Link, List, ListOrdered } from 'lucide-react';

// @ts-ignore;
import { MediaLibrary } from '@/components/MediaLibrary';
export function RichTextEditor({
  value,
  onChange,
  placeholder = '请输入内容...'
}) {
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);
  const [mediaType, setMediaType] = useState('image');
  const editorRef = useRef(null);
  const executeCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      const content = editorRef.current.innerHTML;
      onChange(content);
    }
  };
  const insertMedia = file => {
    if (!editorRef.current) return;
    let mediaHtml = '';
    if (file.type.startsWith('image/')) {
      mediaHtml = `<img src="${file.url}" alt="${file.name}" style="max-width: 100%; height: auto; border-radius: 8px; margin: 10px 0;" />`;
    } else if (file.type.startsWith('video/')) {
      mediaHtml = `<video src="${file.url}" controls style="max-width: 100%; height: auto; border-radius: 8px; margin: 10px 0;"></video>`;
    } else {
      mediaHtml = `<a href="${file.url}" download="${file.name}" style="display: inline-flex; align-items: center; padding: 8px 12px; background: #374151; color: white; border-radius: 6px; text-decoration: none; margin: 5px;">
        <span>📄 ${file.name}</span>
      </a>`;
    }
    document.execCommand('insertHTML', false, mediaHtml);
    const content = editorRef.current.innerHTML;
    onChange(content);
    setShowMediaLibrary(false);
  };
  const handleInput = () => {
    if (editorRef.current) {
      const content = editorRef.current.innerHTML;
      onChange(content);
    }
  };
  const openMediaLibrary = type => {
    setMediaType(type);
    setShowMediaLibrary(true);
  };
  return <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden">
      {/* 工具栏 */}
      <div className="bg-slate-700 border-b border-slate-600 p-2 flex flex-wrap gap-1">
        {/* 文本格式 */}
        <div className="flex items-center border-r border-slate-600 pr-2 mr-2">
          <Button size="sm" variant="ghost" onClick={() => executeCommand('bold')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="粗体">
            <Bold className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => executeCommand('italic')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="斜体">
            <Italic className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => executeCommand('underline')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="下划线">
            <Underline className="w-4 h-4" />
          </Button>
        </div>

        {/* 对齐方式 */}
        <div className="flex items-center border-r border-slate-600 pr-2 mr-2">
          <Button size="sm" variant="ghost" onClick={() => executeCommand('justifyLeft')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="左对齐">
            <AlignLeft className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => executeCommand('justifyCenter')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="居中对齐">
            <AlignCenter className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => executeCommand('justifyRight')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="右对齐">
            <AlignRight className="w-4 h-4" />
          </Button>
        </div>

        {/* 列表 */}
        <div className="flex items-center border-r border-slate-600 pr-2 mr-2">
          <Button size="sm" variant="ghost" onClick={() => executeCommand('insertUnorderedList')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="无序列表">
            <List className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => executeCommand('insertOrderedList')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="有序列表">
            <ListOrdered className="w-4 h-4" />
          </Button>
        </div>

        {/* 媒体插入 */}
        <div className="flex items-center">
          <Button size="sm" variant="ghost" onClick={() => openMediaLibrary('image')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="插入图片">
            <Image className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => openMediaLibrary('video')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="插入视频">
            <Video className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => openMediaLibrary('file')} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="插入文件">
            <FileText className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => {
          const url = prompt('请输入链接地址:');
          if (url) {
            executeCommand('createLink', url);
          }
        }} className="text-slate-300 hover:text-white hover:bg-slate-600 p-2" title="插入链接">
            <Link className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* 编辑区域 */}
      <div ref={editorRef} contentEditable onInput={handleInput} dangerouslySetInnerHTML={{
      __html: value
    }} className="min-h-[300px] p-4 text-slate-300 focus:outline-none" style={{
      minHeight: '300px'
    }} placeholder={placeholder} />

      {/* 媒体库 */}
      <MediaLibrary isOpen={showMediaLibrary} onClose={() => setShowMediaLibrary(false)} onInsert={insertMedia} accept={mediaType === 'image' ? 'image/*' : mediaType === 'video' ? 'video/*' : '*/*'} multiSelect={false} />
    </div>;
}