import React, { useState, useEffect } from 'react';
import { GeneratedResult } from '../types';
import { Copy, Check, Hash, RefreshCw } from 'lucide-react';

interface Props {
  data: GeneratedResult;
  onReset: () => void;
}

const HashtagList: React.FC<Props> = ({ data, onReset }) => {
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);

  // Select all by default when data loads
  useEffect(() => {
    const allTags = new Set<string>();
    data.groups.forEach(group => {
      group.tags.forEach(tag => allTags.add(tag));
    });
    setSelectedTags(allTags);
  }, [data]);

  const toggleTag = (tag: string) => {
    const next = new Set(selectedTags);
    if (next.has(tag)) {
      next.delete(tag);
    } else {
      next.add(tag);
    }
    setSelectedTags(next);
  };

  const copyToClipboard = () => {
    const text = Array.from(selectedTags).join(' ');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="animate-fade-in-up w-full max-w-4xl mx-auto pb-24">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header Actions */}
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 bg-white z-10">
          <div>
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Hash className="w-5 h-5 text-pink-500" />
              Generated Hashtags
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              {selectedTags.size} selected / {data.totalCount} generated
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={onReset}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Start Over
            </button>
            <button
              onClick={copyToClipboard}
              disabled={selectedTags.size === 0}
              className={`px-6 py-2 text-sm font-bold text-white rounded-xl shadow-lg transition-all transform active:scale-95 flex items-center gap-2
                ${copied ? 'bg-green-500' : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90'}
                ${selectedTags.size === 0 ? 'opacity-50 cursor-not-allowed' : ''}
              `}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy Selected'}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {data.groups.map((group, idx) => (
            <div key={idx} className="space-y-3">
              <h4 className="text-sm uppercase tracking-wider text-gray-500 font-semibold pl-1">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.tags.map((tag) => {
                  const isSelected = selectedTags.has(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-200 border
                        ${isSelected 
                          ? 'bg-blue-50 border-blue-200 text-blue-700 font-medium shadow-sm' 
                          : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                        }
                      `}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        
        {/* Preview Box */}
        <div className="bg-gray-50 p-6 border-t border-gray-100">
           <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Clipboard Preview</p>
           <div className="p-3 bg-white rounded-lg border border-gray-200 text-gray-600 text-sm leading-relaxed min-h-[60px]">
             {Array.from(selectedTags).join(' ') || <span className="text-gray-300 italic">No tags selected...</span>}
           </div>
        </div>
      </div>
    </div>
  );
};

export default HashtagList;
