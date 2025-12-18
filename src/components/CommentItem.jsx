// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { Heart, MessageCircle, Share2, Flag, Clock, MoreHorizontal, User } from 'lucide-react';

export function CommentItem({
  comment,
  currentUser,
  onLike,
  onReply,
  isReply = false
}) {
  const [showReplies, setShowReplies] = useState(true);
  const formatTime = timestamp => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString('zh-CN');
  };
  return <div className={`${isReply ? 'ml-4 pl-4 border-l-2 border-slate-600' : ''}`}>
      <div className="flex space-x-3">
        <img src={comment.author.avatar} alt={comment.author.name} className={`${isReply ? 'w-8 h-8' : 'w-10 h-10'} rounded-full`} />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="font-medium text-white">{comment.author.name}</span>
              <span className="text-slate-400 text-sm ml-2">
                <Clock className="w-3 h-3 inline mr-1" />
                {formatTime(comment.createdAt)}
              </span>
            </div>
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white p-1">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
          
          <p className="text-slate-300 mb-3">{comment.content}</p>
          
          <div className="flex items-center space-x-4 text-sm">
            <button onClick={() => onLike(comment.id)} className="flex items-center text-slate-400 hover:text-orange-500 transition-colors">
              <Heart className="w-4 h-4 mr-1" />
              {comment.likes}
            </button>
            <button onClick={() => onReply(comment)} className="flex items-center text-slate-400 hover:text-orange-500 transition-colors">
              <MessageCircle className="w-4 h-4 mr-1" />
              回复
            </button>
            <button className="flex items-center text-slate-400 hover:text-orange-500 transition-colors">
              <Share2 className="w-4 h-4 mr-1" />
              分享
            </button>
            <button className="flex items-center text-slate-400 hover:text-orange-500 transition-colors">
              <Flag className="w-4 h-4 mr-1" />
              举报
            </button>
          </div>
          
          {/* 回复列表 */}
          {comment.replies && comment.replies.length > 0 && <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <button onClick={() => setShowReplies(!showReplies)} className="text-sm text-slate-400 hover:text-white">
                  {showReplies ? '收起' : '展开'} {comment.replies.length} 条回复
                </button>
              </div>
              
              {showReplies && comment.replies.map(reply => <CommentItem key={reply.id} comment={reply} currentUser={currentUser} onLike={onLike} onReply={onReply} isReply={true} />)}
            </div>}
        </div>
      </div>
    </div>;
}