// @ts-ignore;
import React from 'react';

export function Footer({
  $w
}) {
  return <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold text-red-500 mb-4">红色故事</h3>
          <p className="text-gray-400 mb-6">
            传承红色基因，弘扬革命精神，培育时代新人
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'home'
          })} className="hover:text-white transition-colors">
              首页
            </button>
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'stories'
          })} className="hover:text-white transition-colors">
              故事列表
            </button>
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'about'
          })} className="hover:text-white transition-colors">
              关于我们
            </button>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-gray-500">
            © 2024 红色故事. 传承红色基因，讲好中国故事
          </div>
        </div>
      </div>
    </footer>;
}