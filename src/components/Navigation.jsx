// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Home, Settings, Folder, ChevronLeft } from 'lucide-react';

export function Navigation({
  currentPage,
  $w
}) {
  const navItems = [{
    id: 'home',
    label: '主页',
    icon: Home,
    pageId: 'home'
  }, {
    id: 'files',
    label: '文件管理',
    icon: Folder,
    pageId: 'files'
  }, {
    id: 'admin',
    label: '管理',
    icon: Settings,
    pageId: 'admin'
  }];
  return <div className="w-64 bg-slate-800 flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold text-orange-500">红色故事</h1>
      </div>
      
      {/* 导航菜单 */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          {navItems.map(item => {
          const Icon = item.icon;
          return <button key={item.id} onClick={() => $w.utils.navigateTo({
            pageId: item.pageId
          })} className={`nav-item flex items-center px-4 py-3 rounded-lg w-full text-left transition-colors ${currentPage === item.id ? 'bg-orange-500 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>
              <Icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>;
        })}
        </nav>
      </div>
      
      {/* 侧边栏收起按钮 */}
      <div className="p-4 border-t border-slate-700">
        <button className="bg-slate-700 hover:bg-slate-600 p-2 rounded-full">
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
      
      {/* 页脚 */}
      <div className="p-4 border-t border-slate-700 text-xs text-slate-400">
        © sut-code2501
      </div>
    </div>;
}