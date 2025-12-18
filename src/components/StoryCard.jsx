// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button, Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { Eye, Edit, Calendar, User, Clock } from 'lucide-react';

export function StoryCard({
  story,
  onEdit,
  onView,
  onPreview
}) {
  return <Card className="bg-slate-800 border-slate-700 hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
      <div className="relative">
        <img src={story.image} alt={story.title} className="w-full h-48 object-cover" />
        <div className="absolute top-2 right-2 flex space-x-1">
          <Button size="sm" className="bg-orange-500 text-white px-2 py-1 rounded text-xs">
            {story.status === 'published' ? '发布' : '草稿'}
          </Button>
          <Button size="sm" variant="outline" className="bg-slate-700 text-white border-slate-600 px-2 py-1 rounded text-xs" onClick={e => {
          e.stopPropagation();
          onPreview(story.id);
        }}>
            预览
          </Button>
          <Button size="sm" variant="outline" className="bg-slate-700 text-white border-slate-600 px-2 py-1 rounded text-xs" onClick={e => {
          e.stopPropagation();
          onEdit(story.id);
        }}>
            编辑
          </Button>
        </div>
      </div>
      <CardContent className="p-4" onClick={() => onView(story.id)}>
        <h3 className="text-xl font-bold mb-2">{story.title}</h3>
        <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
          <span className="flex items-center">
            <User className="w-4 h-4 mr-1" />
            {story.author}
          </span>
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {story.readTime}
          </span>
        </div>
        <p className="text-slate-300 text-sm line-clamp-3">{story.excerpt}</p>
        <div className="mt-2 text-xs text-slate-400">{story.date}</div>
      </CardContent>
    </Card>;
}