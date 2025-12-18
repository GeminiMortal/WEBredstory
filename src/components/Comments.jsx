// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { MessageCircle, Heart, Share2, User, Clock, Flag, Send, MoreHorizontal } from 'lucide-react';

// @ts-ignore;
import { CommentItem } from './CommentItem';
export function Comments({
  storyId,
  currentUser
}) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const [sortBy, setSortBy] = useState('newest');
  useEffect(() => {
    // 加载评论数据
    loadComments();
  }, [storyId]);
  const loadComments = () => {
    // 模拟评论数据
    const mockComments = [{
      id: 1,
      content: "这个故事真的很感人，八位女英雄的牺牲精神值得我们永远铭记。",
      author: {
        name: "张三",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
      },
      createdAt: "2025-11-24T10:30:00Z",
      likes: 12,
      replies: [{
        id: 11,
        content: "是的，她们的精神永远激励着我们。",
        author: {
          name: "李四",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
        },
        createdAt: "2025-11-24T11:00:00Z",
        likes: 3,
        replies: []
      }]
    }, {
      id: 2,
      content: "感谢分享这段历史，让我们了解了更多关于抗日战争的故事。",
      author: {
        name: "王五",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
      },
      createdAt: "2025-11-24T09:15:00Z",
      likes: 8,
      replies: []
    }];
    setComments(mockComments);
  };
  const handleSubmitComment = async e => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setIsSubmitting(true);
    try {
      // 模拟提交评论
      await new Promise(resolve => setTimeout(resolve, 1000));
      const comment = {
        id: Date.now(),
        content: newComment,
        author: {
          name: currentUser?.name || '匿名用户',
          avatar: currentUser?.avatarUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
        },
        createdAt: new Date().toISOString(),
        likes: 0,
        replies: replyTo ? [] : undefined,
        parentId: replyTo?.id
      };
      if (replyTo) {
        // 回复评论
        setComments(prev => prev.map(c => {
          if (c.id === replyTo.id) {
            return {
              ...c,
              replies: [...c.replies, comment]
            };
          }
          return c;
        }));
      } else {
        // 新评论
        setComments(prev => [comment, ...prev]);
      }
      setNewComment('');
      setReplyTo(null);
    } catch (error) {
      console.error('提交评论失败:', error);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleLike = commentId => {
    setComments(prev => prev.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          likes: comment.likes + 1
        };
      }
      // 检查回复
      if (comment.replies) {
        return {
          ...comment,
          replies: comment.replies.map(reply => reply.id === commentId ? {
            ...reply,
            likes: reply.likes + 1
          } : reply)
        };
      }
      return comment;
    }));
  };
  const handleReply = comment => {
    setReplyTo(comment);
    setNewComment(`@${comment.author.name} `);
  };
  const sortedComments = [...comments].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt) - new Date(a.createdAt);
      case 'oldest':
        return new Date(a.createdAt) - new Date(b.createdAt);
      case 'popular':
        return b.likes - a.likes;
      default:
        return 0;
    }
  });
  return <div className="space-y-6">
      {/* 评论统计 */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold flex items-center">
          <MessageCircle className="w-5 h-5 mr-2 text-orange-500" />
          评论 ({comments.length})
        </h3>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="bg-slate-700 text-white border-slate-600 rounded px-3 py-1 text-sm">
          <option value="newest">最新</option>
          <option value="oldest">最早</option>
          <option value="popular">最热</option>
        </select>
      </div>

      {/* 发表评论 */}
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="p-4">
          {replyTo && <div className="mb-3 p-2 bg-slate-700 rounded flex items-center justify-between">
              <span className="text-sm text-slate-300">
                回复 @{replyTo.author.name}
              </span>
              <Button variant="ghost" size="sm" onClick={() => setReplyTo(null)} className="text-slate-400 hover:text-white p-1">
                ×
              </Button>
            </div>}
          <form onSubmit={handleSubmitComment} className="flex space-x-3">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <Input value={newComment} onChange={e => setNewComment(e.target.value)} placeholder={currentUser ? "写下你的评论..." : "请先登录后再评论"} disabled={!currentUser} className="bg-slate-700 text-white border-slate-600 focus:border-orange-500" />
            </div>
            <Button type="submit" disabled={!currentUser || !newComment.trim() || isSubmitting} className="bg-orange-500 hover:bg-orange-600">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* 评论列表 */}
      <div className="space-y-4">
        {sortedComments.map(comment => <CommentItem key={comment.id} comment={comment} currentUser={currentUser} onLike={handleLike} onReply={handleReply} />)}
      </div>
    </div>;
}