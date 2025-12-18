// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent, CardHeader, CardTitle, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { User, Mail, Lock, Bell, Shield, Palette, Globe } from 'lucide-react';

export function ProfileSettings({
  profileData,
  onSaveProfile
}) {
  const [activeSection, setActiveSection] = useState('account');
  const [formData, setFormData] = useState({
    email: profileData.email,
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    language: 'zh-CN',
    timezone: 'Asia/Shanghai',
    emailNotifications: true,
    pushNotifications: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const sections = [{
    id: 'account',
    label: '账号设置',
    icon: User
  }, {
    id: 'security',
    label: '安全设置',
    icon: Lock
  }, {
    id: 'notifications',
    label: '通知设置',
    icon: Bell
  }, {
    id: 'privacy',
    label: '隐私设置',
    icon: Shield
  }, {
    id: 'appearance',
    label: '外观设置',
    icon: Palette
  }];
  const handleSave = async () => {
    setIsLoading(true);
    try {
      // 模拟保存
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('设置已保存');
    } catch (error) {
      alert('保存失败，请重试');
    } finally {
      setIsLoading(false);
    }
  };
  const renderAccountSettings = () => <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">邮箱地址</label>
        <Input value={formData.email} onChange={e => setFormData(prev => ({
        ...prev,
        email: e.target.value
      }))} className="bg-slate-700 text-white border-slate-600" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">用户名</label>
        <Input value={profileData.name} disabled className="bg-slate-700 text-white border-slate-600 opacity-50" />
      </div>
    </div>;
  const renderSecuritySettings = () => <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">当前密码</label>
        <Input type="password" value={formData.currentPassword} onChange={e => setFormData(prev => ({
        ...prev,
        currentPassword: e.target.value
      }))} className="bg-slate-700 text-white border-slate-600" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">新密码</label>
        <Input type="password" value={formData.newPassword} onChange={e => setFormData(prev => ({
        ...prev,
        newPassword: e.target.value
      }))} className="bg-slate-700 text-white border-slate-600" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">确认新密码</label>
        <Input type="password" value={formData.confirmPassword} onChange={e => setFormData(prev => ({
        ...prev,
        confirmPassword: e.target.value
      }))} className="bg-slate-700 text-white border-slate-600" />
      </div>
    </div>;
  const renderNotificationSettings = () => <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium text-white">邮件通知</div>
          <div className="text-sm text-slate-400">接收重要更新和消息通知</div>
        </div>
        <input type="checkbox" checked={formData.emailNotifications} onChange={e => setFormData(prev => ({
        ...prev,
        emailNotifications: e.target.checked
      }))} className="w-4 h-4" />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium text-white">推送通知</div>
          <div className="text-sm text-slate-400">在浏览器中接收推送通知</div>
        </div>
        <input type="checkbox" checked={formData.pushNotifications} onChange={e => setFormData(prev => ({
        ...prev,
        pushNotifications: e.target.checked
      }))} className="w-4 h-4" />
      </div>
    </div>;
  const renderPrivacySettings = () => <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium text-white">公开个人资料</div>
          <div className="text-sm text-slate-400">允许其他用户查看您的个人资料</div>
        </div>
        <input type="checkbox" defaultChecked className="w-4 h-4" />
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium text-white">显示邮箱</div>
          <div className="text-sm text-slate-400">在个人资料中显示邮箱地址</div>
        </div>
        <input type="checkbox" className="w-4 h-4" />
      </div>
    </div>;
  const renderAppearanceSettings = () => <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">语言</label>
        <Select value={formData.language} onValueChange={value => setFormData(prev => ({
        ...prev,
        language: value
      }))}>
          <SelectTrigger className="bg-slate-700 text-white border-slate-600">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="zh-CN">简体中文</SelectItem>
            <SelectItem value="en-US">English</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">时区</label>
        <Select value={formData.timezone} onValueChange={value => setFormData(prev => ({
        ...prev,
        timezone: value
      }))}>
          <SelectTrigger className="bg-slate-700 text-white border-slate-600">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Asia/Shanghai">北京时间 (UTC+8)</SelectItem>
            <SelectItem value="America/New_York">纽约时间 (UTC-5)</SelectItem>
            <SelectItem value="Europe/London">伦敦时间 (UTC+0)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>;
  const renderSectionContent = () => {
    switch (activeSection) {
      case 'account':
        return renderAccountSettings();
      case 'security':
        return renderSecuritySettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'privacy':
        return renderPrivacySettings();
      case 'appearance':
        return renderAppearanceSettings();
      default:
        return null;
    }
  };
  return <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* 设置导航 */}
      <div className="lg:col-span-1">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <nav className="space-y-2">
              {sections.map(section => {
              const Icon = section.icon;
              return <button key={section.id} onClick={() => setActiveSection(section.id)} className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${activeSection === section.id ? 'bg-orange-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
                  <Icon className="w-4 h-4 mr-3" />
                  {section.label}
                </button>;
            })}
            </nav>
          </CardContent>
        </Card>
      </div>

      {/* 设置内容 */}
      <div className="lg:col-span-3">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle>
              {sections.find(s => s.id === activeSection)?.label}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {renderSectionContent()}
            
            {/* 保存按钮 */}
            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-700">
              <Button variant="outline" className="border-slate-600 text-slate-300">
                取消
              </Button>
              <Button onClick={handleSave} disabled={isLoading} className="bg-orange-500 hover:bg-orange-600">
                {isLoading ? '保存中...' : '保存设置'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>;
}