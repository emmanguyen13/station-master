import React, { useState, useRef } from 'react';
import { Wand2, Palette, Printer, ArrowLeft, Trash2, Clock, Loader2, Camera, FileText, Save } from 'lucide-react';
import { useStationStore } from '../store/useStationStore';
import { ThemeStyle, GradeLevel } from '../types/station';
import { THEMES, getTheme } from '../utils/themes';
import { fileToBase64 } from '../utils/fileUtils';
import Station1Vocab from '../components/stations/Station1Vocab';
import Station2Traffic from '../components/stations/Station2Traffic';
import Station3Comic from '../components/stations/Station3Comic';
import Station4Sentence from '../components/stations/Station4Sentence';
import Station5Grammar from '../components/stations/Station5Grammar';
import Station6Shadowing from '../components/stations/Station6Shadowing';

interface Props {
  apiKey: string;
  onGoToSettings: () => void;
}

export default function StationMaster({ apiKey, onGoToSettings }: Props) {
  const store = useStationStore();
  const [inputText, setInputText] = useState('');
  const [inputGrade, setInputGrade] = useState<GradeLevel>('3');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const printRef = useRef<HTMLDivElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await fileToBase64(file);
    setImageBase64(base64);
    setImagePreview(base64);
  };

  const handleAnalyze = () => {
    if (!apiKey) {
      onGoToSettings();
      return;
    }
    store.analyze(inputText, inputGrade, apiKey, imageBase64 || undefined);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSave = () => {
    store.saveHandout();
  };

  // STEP 1: INPUT
  if (store.step === 'input') {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white text-sm font-bold mb-4 shadow-lg">
            <Wand2 className="w-4 h-4" />
            Station Master
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Phiếu Bài Tập 6 Trạm</h2>
          <p className="text-sm text-gray-400 mt-1">From Text to Quest in 60 Seconds</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2">
          {[
            { num: 1, label: 'Nạp nội dung' },
            { num: 2, label: 'AI phân tích' },
            { num: 3, label: 'Chọn vũ trụ' },
            { num: 4, label: 'Xuất bản' },
          ].map((s, i) => (
            <React.Fragment key={s.num}>
              <div className={`flex items-center gap-1.5 ${i === 0 ? 'text-violet-600' : 'text-gray-300'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-violet-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                  {s.num}
                </div>
                <span className="text-xs font-medium hidden sm:block">{s.label}</span>
              </div>
              {i < 3 && <div className="w-6 h-px bg-gray-200" />}
            </React.Fragment>
          ))}
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Khối lớp
          </label>
          <div className="flex gap-2 mb-5">
            {(['3', '4', '5'] as GradeLevel[]).map(g => (
              <button
                key={g}
                onClick={() => setInputGrade(g)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  inputGrade === g
                    ? 'bg-violet-500 text-white shadow-md scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Lớp {g}
              </button>
            ))}
          </div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nội dung bài học
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Dán nội dung bài học vào đây... (VD: Unit 5: Can you swim? - Vocabulary: swim, dance, sing, cook...)"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-400 focus:border-violet-400 outline-none transition-all bg-white h-36 resize-none mb-4"
          />

          {/* Image upload */}
          <div className="flex items-center gap-3 mb-5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2.5 bg-white text-gray-700 rounded-xl font-semibold border border-gray-200 hover:bg-gray-50 transition-all shadow-sm active:scale-[0.98] flex items-center gap-2 text-sm"
            >
              <Camera className="w-4 h-4" />
              Chụp trang sách
            </button>
            {imagePreview && (
              <div className="flex items-center gap-2">
                <img src={imagePreview} alt="Preview" className="w-12 h-12 rounded-lg object-cover border" />
                <button
                  onClick={() => { setImagePreview(null); setImageBase64(null); }}
                  className="text-xs text-red-500 hover:text-red-700"
                >
                  Xóa
                </button>
              </div>
            )}
          </div>

          {store.error && (
            <div className="bg-red-50 text-red-700 rounded-xl p-3 mb-4 text-sm">
              {store.error}
            </div>
          )}

          {!apiKey && (
            <div className="bg-amber-50 text-amber-700 rounded-xl p-3 mb-4 text-sm">
              Cần API key để sử dụng.{' '}
              <button onClick={onGoToSettings} className="underline font-bold">
                Cài đặt ngay
              </button>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={(!inputText.trim() && !imageBase64) || !apiKey}
            className="w-full px-5 py-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl font-bold hover:from-violet-600 hover:to-pink-600 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base"
          >
            <Wand2 className="w-5 h-5" />
            Tạo Phiếu 6 Trạm
          </button>
        </div>

        {/* History */}
        {store.history.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Phiếu đã tạo
            </h3>
            <div className="space-y-2">
              {store.history.map(h => (
                <div key={h.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <button
                    onClick={() => store.loadHandout(h)}
                    className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-violet-600 text-left"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    {h.unitTitle} (Lớp {h.gradeLevel})
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                      {new Date(h.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                    <button
                      onClick={() => store.deleteHandout(h.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // STEP 2: ANALYZING
  if (store.step === 'analyzing') {
    return (
      <div className="max-w-md mx-auto text-center py-20 animate-fade-in">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <Loader2 className="w-20 h-20 text-violet-500 animate-spin" />
          <Wand2 className="w-8 h-8 text-violet-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">AI đang phân tích bài học...</h3>
        <p className="text-sm text-gray-500 mb-6">Đang trích xuất từ vựng, mẫu câu & ngữ pháp</p>
        <div className="flex flex-wrap justify-center gap-2">
          {['Từ vựng', 'Mẫu câu', 'Ngữ pháp', 'Hội thoại', '6 Trạm'].map((s, i) => (
            <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-violet-100 text-violet-600 animate-pulse font-medium" style={{ animationDelay: `${i * 0.3}s` }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    );
  }

  // STEP 3 & 4: PREVIEW + THEME + EXPORT
  if ((store.step === 'preview' || store.step === 'theme') && store.handout) {
    const theme = getTheme(store.selectedTheme);
    const handout = store.handout;

    return (
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-4 no-print">
          <button
            onClick={store.reset}
            className="px-4 py-2 bg-white text-gray-700 rounded-xl font-semibold border border-gray-200 hover:bg-gray-50 transition-all shadow-sm active:scale-[0.98] flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Tạo phiếu mới
          </button>
          <div className="flex items-center gap-2">
            <button onClick={handleSave} className="px-4 py-2 bg-white text-gray-700 rounded-xl font-semibold border border-gray-200 hover:bg-gray-50 transition-all shadow-sm active:scale-[0.98] flex items-center gap-2 text-sm">
              <Save className="w-4 h-4" />
              Lưu
            </button>
            <button onClick={handlePrint} className="px-4 py-2 bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-xl font-bold hover:from-violet-600 hover:to-pink-600 transition-all shadow-md active:scale-[0.98] flex items-center gap-2 text-sm">
              <Printer className="w-4 h-4" />
              In / Xuất PDF
            </button>
          </div>
        </div>

        {/* Theme Selector */}
        <div className="mb-5 no-print">
          <div className="flex items-center gap-2 mb-2.5">
            <Palette className="w-4 h-4 text-violet-500" />
            <span className="text-sm font-bold text-gray-700">Chọn Vũ trụ</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {(Object.keys(THEMES) as ThemeStyle[]).map(key => {
              const t = THEMES[key];
              const isActive = store.selectedTheme === key;
              return (
                <button
                  key={key}
                  onClick={() => store.changeTheme(key)}
                  className={`shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold transition-all border-2 ${
                    isActive
                      ? `${t.headerBg} text-white border-transparent shadow-lg scale-105`
                      : `bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:shadow-sm`
                  }`}
                >
                  {t.decorEmoji[0]} {t.labelVi}
                </button>
              );
            })}
          </div>
        </div>

        {/* Handout Preview */}
        <div ref={printRef} className={`${theme.bgColor} rounded-3xl p-6`}>
          {/* Header */}
          <div className={`${theme.headerBg} rounded-2xl p-6 mb-6 text-white text-center shadow-lg`}>
            <h1 className={`text-2xl font-bold ${theme.fontClass}`}>
              {theme.decorEmoji[0]} {handout.unitTitle} {theme.decorEmoji[0]}
            </h1>
            <p className="text-sm opacity-90 mt-1">
              Lớp {handout.gradeLevel} | Phiếu Hoạt Động 6 Trạm
            </p>
            <div className="flex justify-center gap-3 mt-3">
              <span className="text-xs bg-white/20 px-4 py-1.5 rounded-full">Họ tên: _______________</span>
              <span className="text-xs bg-white/20 px-4 py-1.5 rounded-full">Ngày: _______________</span>
            </div>
          </div>

          {/* 6 Stations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Station1Vocab data={handout.stations[0]} theme={theme} />
            <Station2Traffic data={handout.stations[1]} theme={theme} />
            <Station3Comic data={handout.stations[2]} theme={theme} />
            <Station4Sentence data={handout.stations[3]} theme={theme} />
            <Station5Grammar data={handout.stations[4]} theme={theme} />
            <Station6Shadowing data={handout.stations[5]} theme={theme} />
          </div>

          {/* Footer */}
          <div className="mt-6 text-center opacity-40 text-xs">
            <p>Tạo bởi Station Master {theme.decorEmoji.join(' ')}</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
