// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { AlertCircle } from 'lucide-react';

export function PreviewTips() {
  return <div className="bg-blue-500 bg-opacity-20 border border-blue-500 rounded-lg p-4">
      <div className="flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5" />
        <div>
          <h4 className="font-medium text-white mb-2">预览提示</h4>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>• 切换预览模式查看不同设备上的显示效果</li>
            <li>• 实际显示效果可能因浏览器和设备而略有差异</li>
            <li>• 发布后可以在故事详情页面查看最终效果</li>
            <li>• 建议在多个设备上测试以确保最佳体验</li>
            <li>• 封面图片在不同设备上可能显示不同的裁剪效果</li>
            <li>• 长文本内容在小屏幕上可能需要滚动查看</li>
          </ul>
        </div>
      </div>
    </div>;
}