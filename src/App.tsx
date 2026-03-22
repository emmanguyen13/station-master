import React, { useState, useEffect } from 'react';
import { Wand2, Settings, Eye, EyeOff, X } from 'lucide-react';
import StationMaster from './pages/StationMaster';

const API_KEY_STORAGE = 'station_master_api_key';

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(API_KEY_STORAGE) || '');
  const [showSettings, setShowSettings] = useState(false);
  const [keyInput, setKeyInput] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    localStorage.setItem(API_KEY_STORAGE, apiKey);
  }, [apiKey]);

  const handleSaveKey = () => {
    setApiKey(keyInput.trim());
    setShowSettings(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 shrink-0 no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 text-white flex items-center justify-center shadow-sm">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">Station Master</h1>
              <p className="text-[11px] text-gray-400">6-Station Handout Builder</p>
            </div>
          </div>
          <button
            onClick={() => { setShowSettings(true); setKeyInput(apiKey); }}
            className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <StationMaster
          apiKey={apiKey}
          onGoToSettings={() => { setShowSettings(true); setKeyInput(apiKey); }}
        />
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">Cài đặt</h2>
              <button onClick={() => setShowSettings(false)} className="p-1 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Anthropic API Key
            </label>
            <div className="relative mb-2">
              <input
                type={showKey ? 'text' : 'password'}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="sk-ant-..."
                className="w-full px-4 py-3 pr-12 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-400 focus:border-violet-400 outline-none transition-all bg-white text-sm"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-gray-400 mb-5">
              Key được lưu trên trình duyệt của bạn, không gửi đi đâu khác ngoài Anthropic API.
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              >
                Hủy
              </button>
              <button
                onClick={handleSaveKey}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl font-bold hover:from-violet-600 hover:to-pink-600 transition-all shadow-md"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
