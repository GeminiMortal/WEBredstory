// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Input } from '@/components/ui';
// @ts-ignore;
import { User, Lock, Eye, EyeOff, Book } from 'lucide-react';

export default function Login(props) {
  const {
    $w
  } = props;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleLogin = async e => {
    e.preventDefault();
    if (!username || !password) {
      alert('请输入用户名和密码');
      return;
    }
    setIsLoading(true);
    try {
      // 模拟登录逻辑
      await new Promise(resolve => setTimeout(resolve, 1000));
      // 登录成功后跳转到管理后台
      $w.utils.navigateTo({
        pageId: 'admin'
      });
    } catch (error) {
      alert('登录失败，请检查用户名和密码');
    } finally {
      setIsLoading(false);
    }
  };
  const handleBackToHome = () => {
    $w.utils.navigateTo({
      pageId: 'home'
    });
  };
  return <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-center justify-center">
      {/* 登录表单 */}
      <div className="bg-slate-800 rounded-xl p-8 w-full max-w-md shadow-2xl">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="bg-orange-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Book className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-orange-500">红色故事</h1>
          <p className="text-slate-400 mt-2 flex items-center justify-center">
            <Lock className="w-4 h-4 mr-2" />
            管理员登录
          </p>
        </div>
        
        {/* 登录表单 */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* 用户名 */}
          <div>
            <label className="block text-sm font-medium mb-2">用户名</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
              <Input type="text" placeholder="请输入用户名" value={username} onChange={e => setUsername(e.target.value)} className="bg-slate-700 text-white pl-10 pr-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-600" />
            </div>
          </div>
          
          {/* 密码 */}
          <div>
            <label className="block text-sm font-medium mb-2">密码</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
              <Input type={showPassword ? 'text' : 'password'} placeholder="请输入密码" value={password} onChange={e => setPassword(e.target.value)} className="bg-slate-700 text-white pl-10 pr-12 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-600" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-slate-400 hover:text-white">
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          {/* 登录按钮 */}
          <Button type="submit" disabled={isLoading} className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 w-full py-2 rounded-lg font-medium transition disabled:opacity-50">
            {isLoading ? '登录中...' : '登录'}
          </Button>
          
          {/* 返回首页 */}
          <div className="text-center">
            <button type="button" onClick={handleBackToHome} className="text-slate-400 hover:text-white text-sm">
              返回首页
            </button>
          </div>
        </form>
      </div>
    </div>;
}