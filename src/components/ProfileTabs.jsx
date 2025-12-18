// @ts-ignore;
import React from 'react';

export function ProfileTabs({
  tabs,
  activeTab,
  onTabChange
}) {
  return <div className="bg-slate-800 border-b border-slate-700">
      <div className="max-w-4xl mx-auto">
        <nav className="flex space-x-8">
          {tabs.map(tab => {
          const Icon = tab.icon;
          return <button key={tab.id} onClick={() => onTabChange(tab.id)} className={`flex items-center px-4 py-4 border-b-2 transition-colors ${activeTab === tab.id ? 'border-orange-500 text-orange-500' : 'border-transparent text-slate-400 hover:text-white'}`}>
              <Icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>;
        })}
        </nav>
      </div>
    </div>;
}