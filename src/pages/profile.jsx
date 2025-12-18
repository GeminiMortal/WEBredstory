// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
// @ts-ignore;
import { User, Settings, Book, TrendingUp } from 'lucide-react';

// @ts-ignore;
import { Navigation } from '@/components/Navigation';
// @ts-ignore;
import { ProfileHeader } from '@/components/ProfileHeader';
// @ts-ignore;
import { ProfileTabs } from '@/components/ProfileTabs';
// @ts-ignore;
import { ProfileOverview } from '@/components/ProfileOverview';
// @ts-ignore;
import { ProfileStories } from '@/components/ProfileStories';
// @ts-ignore;
import { ProfileStats } from '@/components/ProfileStats';
// @ts-ignore;
import { ProfileSettings } from '@/components/ProfileSettings';
export default function ProfilePage(props) {
  const {
    $w
  } = props;
  const [activeTab, setActiveTab] = useState('overview');
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    bio: '',
    location: '',
    website: '',
    avatar: ''
  });
  const [stats, setStats] = useState({
    stories: 0,
    views: 0,
    likes: 0,
    followers: 0
  });
  const [myStories, setMyStories] = useState([]);
  useEffect(() => {
    // 加载用户数据
    loadUserData();
    loadUserStats();
    loadMyStories();
  }, []);
  const loadUserData = () => {
    // 模拟用户数据
    const userData = {
      name: $w.auth.currentUser?.name || '用户名',
      email: $w.auth.currentUser?.email || 'user@example.com',
      bio: '热爱红色文化，致力于传承革命精神',
      location: '北京',
      website: 'https://example.com',
      avatar: $w.auth.currentUser?.avatarUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    };
    setProfileData(userData);
  };
  const loadUserStats = () => {
    // 模拟统计数据
    setStats({
      stories: 12,
      views: 3456,
      likes: 234,
      followers: 89
    });
  };
  const loadMyStories = () => {
    // 模拟用户故事
    const stories = [{
      id: 1,
      title: "八女投江",
      excerpt: "1938年，东北抗日联军的八位女战士随部队西征...",
      views: 1250,
      likes: 89,
      date: "2025-11-24",
      status: "published"
    }, {
      id: 2,
      title: "欧阳海舍身救列车",
      excerpt: "1963年，欧阳海所在部队野营训练时...",
      views: 980,
      likes: 67,
      date: "2025-11-23",
      status: "published"
    }];
    setMyStories(stories);
  };
  const handleSaveProfile = async updatedData => {
    try {
      // 模拟保存
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProfileData(updatedData);
      return true;
    } catch (error) {
      console.error('保存失败:', error);
      return false;
    }
  };
  const handleStoryClick = storyId => {
    $w.utils.navigateTo({
      pageId: 'story-detail',
      params: {
        id: storyId
      }
    });
  };
  const handleEditStory = storyId => {
    $w.utils.navigateTo({
      pageId: 'edit',
      params: {
        id: storyId
      }
    });
  };
  const tabs = [{
    id: 'overview',
    label: '概览',
    icon: User
  }, {
    id: 'stories',
    label: '我的故事',
    icon: Book
  }, {
    id: 'stats',
    label: '数据统计',
    icon: TrendingUp
  }, {
    id: 'settings',
    label: '设置',
    icon: Settings
  }];
  return <div className="min-h-screen bg-slate-900 text-white flex">
      <Navigation currentPage="profile" $w={$w} />
      
      <div className="flex-1 flex flex-col">
        {/* 个人资料头部 */}
        <ProfileHeader profileData={profileData} stats={stats} onSaveProfile={handleSaveProfile} />

        {/* 标签导航 */}
        <ProfileTabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        {/* 主要内容 */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {activeTab === 'overview' && <ProfileOverview profileData={profileData} stats={stats} myStories={myStories} onStoryClick={handleStoryClick} />}
            {activeTab === 'stories' && <ProfileStories stories={myStories} onStoryClick={handleStoryClick} onEditStory={handleEditStory} />}
            {activeTab === 'stats' && <ProfileStats stats={stats} />}
            {activeTab === 'settings' && <ProfileSettings profileData={profileData} onSaveProfile={handleSaveProfile} />}
          </div>
        </main>
      </div>
    </div>;
}