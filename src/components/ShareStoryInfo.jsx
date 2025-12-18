// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { Calendar, Clock, Eye, Heart, MessageCircle, Bookmark, User, Globe, Tag } from 'lucide-react';

export function ShareStoryInfo({
  storyData
}) {
  const formatDate = dateString => {
    return new Date(dateString).toLocaleDateString('zh-CN');
  };
  return <Card className="bg-slate-800 border-slate-700">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <img src={storyData.coverImage} alt={storyData.title} className="w-24 h-24 object-cover rounded-lg" />
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-white mb-2">{storyData.title}</h3>
            <p className="text-slate-300 text-sm mb-3">{storyData.description}</p>
            <div className="flex items-center space-x-4 text-sm text-slate-400 mb-3">
              <span className="flex items-center">
                <User className="w-4 h-4 mr-1" />
                {storyData.author}
              </span>
              <span>•</span>
              <span>{storyData.category}</span>
              <span>•</span>
              <span>{storyData.readTime}</span>
              <span>•</span>
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {formatDate(storyData.publishDate)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1 mb-3">
              {storyData.tags.map((tag, index) => <span key={index} className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">
                  {tag}
                </span>)}
            </div>
            <div className="flex items-center space-x-6 text-sm text-slate-400">
              <span className="flex items-center">
                <Eye className="w-4 h-4 mr-1" />
                {storyData.views}
              </span>
              <span className="flex items-center">
                <Heart className="w-4 h-4 mr-1" />
                {storyData.likes}
              </span>
              <span className="flex items-center">
                <MessageCircle className="w-4 h-4 mr-1" />
                {storyData.comments}
              </span>
              <span className="flex items-center">
                <Bookmark className="w-4 h-4 mr-1" />
                {storyData.bookmarks}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>;
}