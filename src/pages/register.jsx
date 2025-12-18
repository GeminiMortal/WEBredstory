// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Button, Input, Card, CardContent } from '@/components/ui';
// @ts-ignore;
import { User, Lock, Mail, Eye, EyeOff, Book, AlertCircle, Check } from 'lucide-react';

// @ts-ignore;
import { Navigation } from '@/components/Navigation';
export default function Register(props) {
  const {
    $w
  } = props;
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(1); // 1: 基本信息, 2: 验证邮箱, 3: 完成
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // 清除对应字段的错误
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = '请输入用户名';
    } else if (formData.username.length < 3) {
      newErrors.username = '用户名至少3个字符';
    }
    if (!formData.email.trim()) {
      newErrors.email = '请输入邮箱';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    if (!formData.password) {
      newErrors.password = '请输入密码';
    } else if (formData.password.length < 6) {
      newErrors.password = '密码至少6个字符';
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = '请确认密码';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
    }
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = '请同意用户协议和隐私政策';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setIsLoading(true);
    try {
      // 模拟注册请求
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStep(2); // 进入邮箱验证步骤
    } catch (error) {
      setErrors(prev => ({
        ...prev,
        submit: '注册失败，请重试'
      }));
    } finally {
      setIsLoading(false);
    }
  };
  const handleResendEmail = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('验证码已重新发送');
    } catch (error) {
      alert('发送失败，请重试');
    }
  };
  const handleVerifyEmail = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStep(3); // 注册完成
    } catch (error) {
      alert('验证失败，请重试');
    }
  };
  const handleBackToLogin = () => {
    $w.utils.navigateTo({
      pageId: 'login'
    });
  };
  if (step === 2) {
    return <div className="min-h-screen bg-slate-900 text-white flex">
        <Navigation currentPage="register" $w={$w} />
        <div className="flex-1 flex items-center justify-center">
          <Card className="bg-slate-800 rounded-xl p-8 w-full max-w-md shadow-2xl">
            <div className="text-center mb-6">
              <div className="bg-orange-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-orange-500 mb-2">验证邮箱</h1>
              <p className="text-slate-400">我们已向 {formData.email} 发送了验证码</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">验证码</label>
                <Input type="text" placeholder="请输入6位验证码" maxLength={6} className="bg-slate-700 text-white border-slate-600 focus:border-orange-500 text-center text-lg tracking-widest" />
              </div>
              
              <Button onClick={handleVerifyEmail} className="w-full bg-orange-500 hover:bg-orange-600">
                验证邮箱
              </Button>
              
              <div className="text-center">
                <button type="button" onClick={handleResendEmail} className="text-slate-400 hover:text-white text-sm">
                  没有收到验证码？重新发送
                </button>
              </div>
              
              <div className="text-center">
                <button type="button" onClick={() => setStep(1)} className="text-slate-400 hover:text-white text-sm">
                  返回修改信息
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>;
  }
  if (step === 3) {
    return <div className="min-h-screen bg-slate-900 text-white flex">
        <Navigation currentPage="register" $w={$w} />
        <div className="flex-1 flex items-center justify-center">
          <Card className="bg-slate-800 rounded-xl p-8 w-full max-w-md shadow-2xl text-center">
            <div className="mb-6">
              <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-green-500 mb-2">注册成功！</h1>
              <p className="text-slate-400">欢迎加入红色故事平台</p>
            </div>
            
            <div className="space-y-4">
              <div className="bg-slate-700 rounded-lg p-4">
                <p className="text-sm text-slate-300 mb-2">用户信息</p>
                <p className="text-white font-medium">{formData.username}</p>
                <p className="text-slate-400 text-sm">{formData.email}</p>
              </div>
              
              <Button onClick={handleBackToLogin} className="w-full bg-orange-500 hover:bg-orange-600">
                前往登录
              </Button>
            </div>
          </Card>
        </div>
      </div>;
  }
  return <div className="min-h-screen bg-slate-900 text-white flex">
      <Navigation currentPage="register" $w={$w} />
      <div className="flex-1 flex items-center justify-center">
        <Card className="bg-slate-800 rounded-xl p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-6">
            <div className="bg-orange-500 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Book className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-orange-500 mb-2">注册账号</h1>
            <p className="text-slate-400">创建您的红色故事账号</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">用户名 *</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
                <Input type="text" placeholder="请输入用户名" value={formData.username} onChange={e => handleInputChange('username', e.target.value)} className="bg-slate-700 text-white pl-10 pr-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-600" />
              </div>
              {errors.username && <div className="flex items-center mt-1 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.username}
                </div>}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">邮箱 *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
                <Input type="email" placeholder="请输入邮箱" value={formData.email} onChange={e => handleInputChange('email', e.target.value)} className="bg-slate-700 text-white pl-10 pr-4 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-600" />
              </div>
              {errors.email && <div className="flex items-center mt-1 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.email}
                </div>}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">密码 *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
                <Input type={showPassword ? 'text' : 'password'} placeholder="请输入密码" value={formData.password} onChange={e => handleInputChange('password', e.target.value)} className="bg-slate-700 text-white pl-10 pr-12 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-600" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-slate-400 hover:text-white">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <div className="flex items-center mt-1 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.password}
                </div>}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">确认密码 *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
                <Input type={showConfirmPassword ? 'text' : 'password'} placeholder="请再次输入密码" value={formData.confirmPassword} onChange={e => handleInputChange('confirmPassword', e.target.value)} className="bg-slate-700 text-white pl-10 pr-12 py-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-orange-500 border-slate-600" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-2.5 text-slate-400 hover:text-white">
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && <div className="flex items-center mt-1 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.confirmPassword}
                </div>}
            </div>
            
            <div className="flex items-center">
              <input type="checkbox" id="agreeTerms" checked={formData.agreeTerms} onChange={e => handleInputChange('agreeTerms', e.target.checked)} className="mr-2" />
              <label htmlFor="agreeTerms" className="text-sm text-slate-300">
                我已阅读并同意
                <a href="#" className="text-orange-500 hover:text-orange-400 ml-1">用户协议</a>
                和
                <a href="#" className="text-orange-500 hover:text-orange-400 ml-1">隐私政策</a>
              </label>
            </div>
            {errors.agreeTerms && <div className="flex items-center text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.agreeTerms}
              </div>}
            
            {errors.submit && <div className="flex items-center text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.submit}
              </div>}
            
            <Button type="submit" disabled={isLoading} className="w-full bg-orange-500 hover:bg-orange-600">
              {isLoading ? '注册中...' : '注册'}
            </Button>
            
            <div className="text-center">
              <span className="text-slate-400">已有账号？</span>
              <button type="button" onClick={handleBackToLogin} className="text-orange-500 hover:text-orange-400 ml-1">
                立即登录
              </button>
            </div>
          </form>
        </Card>
      </div>
    </div>;
}