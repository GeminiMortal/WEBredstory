// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Input } from '@/components/ui';
// @ts-ignore;
import { Edit, Camera, MapPin, Calendar } from 'lucide-react';

export function ProfileHeader({
  profileData,
  stats,
  onSaveProfile
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(profileData);
  const handleSave = async () => {
    const success = await onSaveProfile(editData);
    if (success) {
      setIsEditing(false);
    }
  };
  const handleCancel = () => {
    setEditData(profileData);
    setIsEditing(false);
  };
  const handleAvatarUpload = e => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = event => {
        setEditData(prev => ({
          ...prev,
          avatar: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  return <header className="bg-slate-800 p-6 border-b border-slate-700">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-start space-x-6">
          {/* 头像 */}
          <div className="relative">
            <img src={isEditing ? editData.avatar : profileData.avatar} alt="头像" className="w-24 h-24 rounded-full" />
            {isEditing && <label className="absolute bottom-0 right-0 bg-orange-500 p-2 rounded-full cursor-pointer hover:bg-orange-600">
                <Camera className="w-4 h-4 text-white" />
                <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
              </label>}
          </div>
          
          {/* 基本信息 */}
          <div className="flex-1">
            {isEditing ? <div className="space-y-4">
                <Input value={editData.name} onChange={e => setEditData(prev => ({
              ...prev,
              name: e.target.value
            }))} className="bg-slate-700 text-white border-slate-600" />
                <Input value={editData.bio} onChange={e => setEditData(prev => ({
              ...prev,
              bio: e.target.value
            }))} placeholder="个人简介" className="bg-slate-700 text-white border-slate-600" />
                <div className="flex space-x-4">
                  <Input value={editData.location} onChange={e => setEditData(prev => ({
                ...prev,
                location: e.target.value
              }))} placeholder="所在地" className="bg-slate-700 text-white border-slate-600" />
                  <Input value={editData.website} onChange={e => setEditData(prev => ({
                ...prev,
                website: e.target.value
              }))} placeholder="个人网站" className="bg-slate-700 text-white border-slate-600" />
                </div>
                <div className="flex space-x-2">
                  <Button onClick={handleSave} className="bg-orange-500 hover:bg-orange-600">
                    保存
                  </Button>
                  <Button variant="outline" onClick={handleCancel} className="border-slate-600 text-slate-300">
                    取消
                  </Button>
                </div>
              </div> : <div>
                <h1 className="text-2xl font-bold mb-2">{profileData.name}</h1>
                <p className="text-slate-300 mb-4">{profileData.bio}</p>
                <div className="flex items-center space-x-4 text-sm text-slate-400">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {profileData.location}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    2025年11月加入
                  </span>
                  {profileData.website && <a href={profileData.website} target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:text-orange-400">
                      {profileData.website}
                    </a>}
                </div>
                <div className="mt-4">
                  <Button onClick={() => setIsEditing(true)} variant="outline" className="border-slate-600 text-slate-300">
                    <Edit className="w-4 h-4 mr-2" />
                    编辑资料
                  </Button>
                </div>
              </div>}
          </div>
          
          {/* 统计数据 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">{stats.stories}</div>
              <div className="text-sm text-slate-400">故事</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-500">{stats.followers}</div>
              <div className="text-sm text-slate-400">关注者</div>
            </div>
          </div>
        </div>
      </div>
    </header>;
}