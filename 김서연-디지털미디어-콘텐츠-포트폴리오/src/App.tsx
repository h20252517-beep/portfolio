/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lightbulb,
  MessageSquare,
  Zap,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  User,
  FolderKanban,
  Award,
  Sliders,
  TrendingUp,
  Mail,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Download,
  Flame,
  Layout,
  Sun,
  Moon
} from 'lucide-react';
import {
  PERSONAL_INFO,
  INTRO,
  COMPETENCIES,
  PROJECT_1,
  PROJECT_2,
  PROJECT_3,
  CREATIVE_EXPERIENCE,
  TOOLS,
  ACTIVITIES,
  GROWTH_PROCESS,
  CONCLUSION,
} from './data';
import DocumentModal from './components/DocumentModal';
import BinaryOppositionGraph from './components/BinaryOppositionGraph';
import CuteCursor from './components/CuteCursor';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'slide' | 'print'>('slide');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme-mode') === 'dark';
  });
  const [selectedDoc, setSelectedDoc] = useState<{
    isOpen: boolean;
    title: string;
    fileName: string;
    fileType: 'docs' | 'slides';
  }>({
    isOpen: false,
    title: '',
    fileName: '',
    fileType: 'docs',
  });
  const [showIndexDropdown, setShowIndexDropdown] = useState(false);
  const [hoveredTool, setHoveredTool] = useState<number | null>(null);
  const [scrollPercentage, setScrollPercentage] = useState(0);

  const totalSlides = 15;

  const navigateSlice = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    } else {
      setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
    setShowIndexDropdown(false);
  };

  useEffect(() => {
    if (isDarkMode) {
      localStorage.setItem('theme-mode', 'dark');
    } else {
      localStorage.setItem('theme-mode', 'light');
    }
  }, [isDarkMode]);

  // Handle dynamic progress tracking
  useEffect(() => {
    if (viewMode === 'slide') {
      const percentage = ((currentSlide + 1) / totalSlides) * 100;
      setScrollPercentage(percentage);
    } else {
      const handleScroll = () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollHeight > 0) {
          const percentage = (window.scrollY / scrollHeight) * 100;
          setScrollPercentage(percentage);
        } else {
          setScrollPercentage(0);
        }
      };

      window.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [viewMode, currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'slide') return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        navigateSlice('next');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateSlice('prev');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  const slideTitles = [
    '🎀 01. 포트폴리오 첫 화면',
    '🌸 02. 자기소개 & 관심분야',
    '⭐ 03. 나의 핵심 역량',
    '🎮 04. 프로젝트 ①: 개요 및 장르',
    '🧩 05. 프로젝트 ①: 담당 역할 & 에셋',
    '🏆 06. 프로젝트 ①: 배운 점',
    '🎧 07. 프로젝트 ②: 광고 이항대립 분석',
    '💡 08. 프로젝트 ②: 배운 점',
    '🔥 09. 프로젝트 ③: 브랜드 마케팅 전략',
    '📝 10. 프로젝트 ③: 역할 & 배운 점',
    '🎨 11. 디자인 가공 경험',
    '🛠️ 12. 보유 생산성 툴 역량',
    '🎈 13. 관련 대외 활동 및 원경험',
    '🌱 14. 전공 기획자적 성장과정',
    '💌 15. 마무리 한마디',
  ];

  const handleOpenDoc = (title: string, fileName: string, fileType: 'docs' | 'slides') => {
    setSelectedDoc({
      isOpen: true,
      title,
      fileName,
      fileType,
    });
  };

  return (
    <div id="portfolio-app" className={`min-h-screen bg-[#faf6f0] text-[#4a3e3d] flex flex-col justify-between selection:bg-pink-100 selection:text-pink-700 transition-all duration-300 relative ${isDarkMode ? 'dark' : ''}`}>
      {/* Dynamic Scroll/Slide Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#ffd4dc]/20 dark:bg-[#3d3150]/20 z-[9999] pointer-events-none">
        <div 
          className="h-full bg-gradient-to-r from-pink-400 via-pink-300 to-amber-300 transition-all duration-300 ease-out shadow-[0_1px_4px_rgba(255,182,193,0.5)]"
          style={{ width: `${scrollPercentage}%` }}
        />
      </div>

      {/* Adorable custom trail and cursor bubble follower */}
      <CuteCursor />

      {/* Sweet Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b-2 border-[#f5ebe1] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ffd4dc] to-[#ffb8c5] flex items-center justify-center shadow-md animate-bounce-gentle">
              <span className="font-display text-lg font-bold text-white">서연</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-base font-bold tracking-tight text-[#4a3e3d] block">김서연</span>
                <span className="text-[10px] bg-pink-100 text-pink-600 px-1.5 py-0.5 rounded-full font-bold">20252517</span>
              </div>
              <span className="text-[10px] text-amber-600 font-semibold block">디지털미디어 콘텐츠 전공 🎀</span>
            </div>
          </div>

          {/* Mode Selector & Quick Index Dropdown */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            {viewMode === 'slide' && (
              <div className="relative">
                <button
                  id="slide-index-btn"
                  onClick={() => setShowIndexDropdown(!showIndexDropdown)}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-pink-50/50 border-2 border-[#f3e6dd] rounded-xl text-xs font-bold text-[#4a3e3d] transition-all duration-200 shadow-sm"
                >
                  <span className="text-pink-500 font-mono">{String(currentSlide + 1).padStart(2, '0')}</span>
                  <span className="text-[#a19290]">/</span>
                  <span className="text-slate-555 font-mono">{totalSlides} Leaf</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showIndexDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showIndexDropdown && (
                  <div className="absolute right-0 mt-2 w-64 max-h-[350px] overflow-y-auto bg-white border-2 border-[#f3e6dd] rounded-2xl shadow-xl z-50 p-2 divide-y divide-[#f7f0eb] scrollbar-thin">
                    {slideTitles.map((title, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setCurrentSlide(index);
                          setShowIndexDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 text-xs rounded-xl transition-colors flex items-center justify-between ${
                          currentSlide === index
                            ? 'bg-gradient-to-r from-pink-100 to-pink-200/50 text-pink-700 font-bold'
                            : 'hover:bg-[#faf6f0] text-[#71605e]'
                        }`}
                      >
                        <span className="font-medium">{title}</span>
                        {currentSlide === index && <span className="w-1.5 h-1.5 rounded-full bg-pink-500 block" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Layout Changer */}
            <div className="bg-[#f0e6dd]/40 border-2 border-[#f3e6dd] rounded-xl p-1 flex gap-1 bg-white">
              <button
                id="mode-slide-btn"
                onClick={() => setViewMode('slide')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'slide'
                    ? 'bg-gradient-to-br from-[#ffd4dc] to-[#ffb8c5] text-pink-850 shadow-sm'
                    : 'text-[#8b7978] hover:text-[#4a3e3d]'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">슬라이드</span>
              </button>
              <button
                id="mode-scroll-btn"
                onClick={() => setViewMode('print')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  viewMode === 'print'
                    ? 'bg-gradient-to-br from-[#ffd4dc] to-[#ffb8c5] text-pink-850 shadow-sm'
                    : 'text-[#8b7978] hover:text-[#4a3e3d]'
                }`}
              >
                <Layout className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">한눈에 스크롤</span>
              </button>
            </div>

            {/* Adorable Theme Switcher */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 bg-white border-2 border-[#f3e6dd] hover:border-pink-300 rounded-xl transition-all cursor-pointer shadow-sm relative flex items-center justify-center group active:scale-95 w-10 h-10 select-none shrink-0"
              title={isDarkMode ? '낮 모드로 보기 ☀️' : '밤 모드로 보기 🌙'}
            >
              {isDarkMode ? (
                <Sun className="w-4.5 h-4.5 text-amber-500 animate-pulse" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-indigo-500 animate-bounce-gentle" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 flex flex-col justify-center">
        {viewMode === 'slide' ? (
          /* Slide View (Presentation Mode) */
          <div className="relative min-h-[500px] md:min-h-[560px] w-full flex items-center justify-center focus:outline-none">
            {/* Previous Slide Floating Action Button */}
            <button
              id="prev-slide-float"
              onClick={() => navigateSlice('prev')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 z-35 w-11 h-11 rounded-full bg-white border-2 border-[#f3e6dd] hover:bg-pink-50 text-[#8b7978] hover:text-pink-600 flex items-center justify-center transition-all shadow-md hover:scale-110 active:scale-95 cursor-pointer max-md:hidden"
              aria-label="이전 장표"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Slide Stage Container with transition */}
            <div className="w-full max-w-5xl bg-white border-4 border-[#f0e4dc] rounded-[32px] p-6 sm:p-8 md:p-12 min-h-[460px] md:min-h-[530px] flex flex-col justify-between shadow-lg relative overflow-hidden backdrop-blur-sm shadow-[#8b5e3c]/5">
              
              {/* Cute cozy polka dot background */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffd4dc_2px,transparent_2px)] [background-size:24px_24px] opacity-15 pointer-events-none rounded-[28px]" />
              
              {/* Floating Slide Count Accent */}
              <div className="absolute top-4 right-6 font-mono text-xs font-bold text-pink-400 select-none bg-pink-550/10 px-2.5 py-1 rounded-full bg-pink-100/50">
                🎀 PAGE {String(currentSlide + 1).padStart(2, '0')}/15
              </div>

              {/* Inner Layout Router based on currentSlide index */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="flex-1 flex flex-col justify-center text-[#4a3e3d]"
                >
                  {renderSlideContent(currentSlide, handleOpenDoc, hoveredTool, setHoveredTool)}
                </motion.div>
              </AnimatePresence>

              {/* Inside-slide Minimal dot indicators & mobile controls */}
              <div className="mt-8 pt-6 border-t-2 border-[#fdfaf6] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 flex-wrap justify-center">
                  {Array.from({ length: 15 }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        currentSlide === idx ? 'w-6 bg-pink-400' : 'w-2.5 bg-pink-100 hover:bg-pink-200'
                      }`}
                      title={slideTitles[idx]}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    id="controls-prev-btn"
                    onClick={() => navigateSlice('prev')}
                    className="p-2.5 bg-[#fdfaf6] hover:bg-pink-100/40 border border-[#f3e6dd] rounded-xl text-pink-500 hover:text-pink-600 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono text-amber-600 font-bold px-2">
                    {String(currentSlide + 1).padStart(2, '0')} / 15
                  </span>
                  <button
                    id="controls-next-btn"
                    onClick={() => navigateSlice('next')}
                    className="p-2.5 bg-[#fdfaf6] hover:bg-pink-100/40 border border-[#f3e6dd] rounded-xl text-pink-500 hover:text-pink-600 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] text-[#a19290] font-bold hidden md:inline ml-2 select-none">🐾 방향키(←/→) 작동 중!</span>
                </div>
              </div>
            </div>

            {/* Next Slide Floating Action Button */}
            <button
              id="next-slide-float"
              onClick={() => navigateSlice('next')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 z-35 w-11 h-11 rounded-full bg-white border-2 border-[#f3e6dd] hover:bg-pink-50 text-[#8b7978] hover:text-pink-600 flex items-center justify-center transition-all shadow-md hover:scale-110 active:scale-95 cursor-pointer max-md:hidden"
              aria-label="다음 장표"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          /* Scroll View (Continuous Narrative Mode) */
          <div className="w-full max-w-4xl mx-auto space-y-12">
            <div className="text-center pb-6 border-b-2 border-[#f1e6dd]">
              <div className="inline-block p-1.5 bg-amber-100 rounded-full text-lg mb-2">🐾</div>
              <h2 className="text-2xl font-bold font-display text-[#4a3e3d] tracking-tight mb-2">김서연 개인 포트폴리오 (한눈에 보는 리포트)</h2>
              <p className="text-xs text-[#8b7978] max-w-lg mx-auto">15장의 포트폴리오를 연속적으로 읽어가며 기획 역량과 가학적 산출물을 한눈에 훑어보는 모드입니다.</p>
            </div>

            {Array.from({ length: 15 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-white border-4 border-[#f0e4dc] rounded-[32px] p-6 sm:p-8 md:p-12 relative overflow-hidden shadow-md animate-in fade-in slide-in-from-bottom-6 duration-300"
              >
                {/* Section tag indicator */}
                <div className="absolute top-4 right-6 font-mono text-xs font-bold text-pink-400 select-none bg-pink-100/50 px-2.5 py-1 rounded-full">
                  🎀 Leaf {String(idx + 1).padStart(2, '0')}
                </div>
                {renderSlideContent(idx, handleOpenDoc, hoveredTool, setHoveredTool)}
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Adorable Sweet Footer */}
      <footer className="bg-white border-t-2 border-[#f5ebe1] py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-xs text-amber-700/80 font-bold tracking-wide">
              🧸 2026 KIM SEO-YEON. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#8a7270] font-bold">
            <span>디지털미디어 콘텐츠 전공</span>
            <span>•</span>
            <span>학번 20252517</span>
            <span>•</span>
            <span className="flex items-center gap-1.5 p-1 px-3 bg-pink-50 rounded-full text-pink-600">
              <Mail className="w-3.5 h-3.5" />
              {PERSONAL_INFO.email}
            </span>
          </div>
        </div>
      </footer>

      {/* Document Modal Preview Container */}
      <DocumentModal
        isOpen={selectedDoc.isOpen}
        onClose={() => setSelectedDoc({ ...selectedDoc, isOpen: false })}
        title={selectedDoc.title}
        fileName={selectedDoc.fileName}
        fileType={selectedDoc.fileType}
        author={PERSONAL_INFO.name}
      />
    </div>
  );
}

/**
 * Dynamic Gameplay Image with fallback support for custom user upload
 */
function Project1GameplayImage() {
  const [src, setSrc] = useState('/src/assets/images/food_delivery_rush_gameplay.png');

  return (
    <img
      src={src}
      alt="Food Delivery Rush Gameplay"
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      referrerPolicy="no-referrer"
      onError={() => {
        if (src !== '/src/assets/images/food_delivery_rush_gameplay_1781005132011.png') {
          setSrc('/src/assets/images/food_delivery_rush_gameplay_1781005132011.png');
        }
      }}
    />
  );
}

/**
 * Interactive gallery for Project 1 - Food Delivery Rush
 */
function Project1Gallery() {
  const [activeTab, setActiveTab] = useState<'title' | 'gameplay'>('title');
  const [gameplaySrc, setGameplaySrc] = useState('/src/assets/images/food_delivery_rush_gameplay.png');

  return (
    <div className="p-2.5 bg-white border-2 border-[#f3e6dd] rounded-[24px] overflow-hidden shadow-md relative group">
      {/* Tab Switcher */}
      <div className="absolute top-4 right-4 flex gap-1 z-10 bg-white/95 dark:bg-[#1e1929]/95 border border-[#f3e6dd] dark:border-[#352a46] p-1 rounded-full shadow-sm">
        <button
          onClick={() => setActiveTab('title')}
          className={`px-3 py-1.5 text-[10px] font-extrabold rounded-full transition-all cursor-pointer ${
            activeTab === 'title'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'text-[#4a3e3d] hover:bg-pink-50'
          }`}
        >
          🎮 타이틀
        </button>
        <button
          onClick={() => setActiveTab('gameplay')}
          className={`px-3 py-1.5 text-[10px] font-extrabold rounded-full transition-all cursor-pointer ${
            activeTab === 'gameplay'
              ? 'bg-emerald-500 text-white shadow-sm'
              : 'text-[#4a3e3d] hover:bg-pink-50'
          }`}
        >
          🛵 실행화면
        </button>
      </div>

      <div className="relative aspect-[16/10] sm:aspect-[4/3] md:aspect-[16/10] rounded-xl overflow-hidden bg-slate-50">
        <img
          src={
            activeTab === 'title'
              ? '/src/assets/images/food_delivery_rush_1780998827793.png'
              : gameplaySrc
          }
          alt={activeTab === 'title' ? 'Food Delivery Rush Title' : 'Food Delivery Rush Gameplay'}
          className="w-full h-full object-cover transition-all duration-350 transform group-hover:scale-[1.01]"
          referrerPolicy="no-referrer"
          onError={() => {
            if (activeTab === 'gameplay' && gameplaySrc !== '/src/assets/images/food_delivery_rush_gameplay_1781005132011.png') {
              setGameplaySrc('/src/assets/images/food_delivery_rush_gameplay_1781005132011.png');
            }
          }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-amber-700 px-1 font-bold">
        <span className="dark:text-amber-200">
          {activeTab === 'title' ? '로딩/메인 대기 화면 🎮' : '3D 픽셀 주행 화면 🛵'}
        </span>
        <span className="text-emerald-500">PIXEL ART STYLE 👾</span>
      </div>
    </div>
  );
}

/**
 * Slide router renderer - renders the precise JSX layout based on slide index
 */
function renderSlideContent(
  index: number,
  onOpenDoc: (title: string, fileName: string, type: 'docs' | 'slides') => void,
  hoveredTool: number | null,
  setHoveredTool: (index: number | null) => void
) {
  switch (index) {
    case 0:
      /* SLIDE 1: Cover */
      return (
        <div className="text-center py-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-150 border-2 border-pink-200 text-pink-600 text-xs font-bold tracking-wider font-display mb-6 uppercase bounce-cute bg-pink-50">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            2026 1학기 DIGITAL MEDIA PORTFOLIO
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-display tracking-tight text-[#4a3e3d] mb-6 leading-tight max-w-3xl mx-auto">
            {PERSONAL_INFO.portfolioTitle}
          </h1>
          <div className="w-20 h-1.5 bg-gradient-to-r from-pink-300 via-amber-300 to-indigo-300 mx-auto rounded-full mb-10" />
          
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl mx-auto text-center font-display">
            <div className="p-3 sm:p-4 bg-[#faf6f0] border-2 border-[#f3e6dd] rounded-2xl shadow-sm">
              <span className="block text-[11px] text-[#a19290] font-bold mb-1">🎀 이름</span>
              <span className="text-sm sm:text-base font-bold text-[#4a3e3d]">{PERSONAL_INFO.name}</span>
            </div>
            <div className="p-3 sm:p-4 bg-[#faf6f0] border-2 border-[#f3e6dd] rounded-2xl shadow-sm">
              <span className="block text-[11px] text-[#a19290] font-bold mb-1">🐾 학번</span>
              <span className="text-sm sm:text-base font-bold text-[#4a3e3d]">{PERSONAL_INFO.studentId}</span>
            </div>
            <div className="p-3 sm:p-4 bg-[#faf6f0] border-2 border-[#f3e6dd] rounded-2xl shadow-sm flex flex-col justify-center items-center">
              <span className="block text-[11px] text-[#a19290] font-bold mb-1">🌸 전공</span>
              <span className="text-[10px] sm:text-xs md:text-sm font-bold text-[#4a3e3d] block whitespace-nowrap" title={PERSONAL_INFO.major}>
                디지털미디어콘텐츠
              </span>
            </div>
          </div>
        </div>
      );

    case 1:
      /* SLIDE 2: About Me (자기소개) */
      return (
        <div className="grid md:grid-cols-12 gap-8 items-center py-4">
          <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-20 h-20 rounded-[24px] bg-amber-100 border-3 border-amber-300 flex items-center justify-center mb-4 shadow-sm animate-bounce-gentle">
              <User className="w-10 h-10 text-amber-600" />
            </div>
            <h3 className="text-2xl font-bold text-[#4a3e3d] mb-1 font-display">자기소개 🌸</h3>
            <span className="text-xs text-pink-500 font-extrabold tracking-wider uppercase mb-3">Introduce & Interests</span>
            <div className="w-12 h-1 bg-pink-300 rounded-full mb-4 max-md:mx-auto" />
          </div>
          <div className="md:col-span-12 space-y-6">
            <p className="text-lg md:text-xl text-[#5c4a49] leading-relaxed font-semibold text-center md:text-left bg-pink-50/50 p-6 rounded-3xl border-2 border-[#ffd4dc] italic">
              &ldquo;{INTRO.bio}&rdquo;
            </p>
            <div>
              <h4 className="text-sm font-bold text-[#a19290] uppercase tracking-wider mb-4 text-center md:text-left flex items-center justify-center md:justify-start gap-1">
                🧁 나의 관심 분야 (Keywords of Interest)
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {INTRO.interests.map((interest, idx) => {
                  const icons = ['💡', '🎮', '❤️', '📊'];
                  return (
                    <div
                      key={idx}
                      className="p-4 bg-white border-2 border-[#f3e6dd] rounded-2xl transition-all duration-300 hover:border-pink-300 hover:-translate-y-1 shadow-sm text-center"
                    >
                      <div className="w-8 h-8 rounded-full bg-pink-50 text-pink-500 flex items-center justify-center mb-3 mx-auto border border-pink-100 font-bold">
                        {icons[idx] || '⭐'}
                      </div>
                      <span className="text-sm font-extrabold text-[#4a3e3d]">
                        {interest}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      );

    case 2:
      /* SLIDE 3: Core Competencies (나의 핵심 역량) */
      return (
        <div className="space-y-6 py-2">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display">나의 핵심 역량 ⭐</h3>
            <span className="text-xs text-[#a19290] font-bold uppercase block mt-1">Core Competencies</span>
            <div className="w-12 h-1 bg-amber-400 rounded-full mt-3 max-md:mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPETENCIES.map((comp, idx) => {
              const stickerMap: Record<string, string> = {
                'Lightbulb': '💡',
                'MessageSquare': '💬',
                'Zap': '⚡',
                'CheckCircle': '🏅',
              };
              return (
                <div
                  key={idx}
                  className="p-5 bg-white border-2 border-[#f3e6dd] rounded-[24px] hover:border-pink-300 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-sm"
                >
                  <div>
                    <div className="w-10 h-10 rounded-2xl bg-amber-150 border border-amber-250 flex items-center justify-center mb-4 shadow-sm text-lg bg-amber-50">
                      {stickerMap[comp.icon] || '⭐'}
                    </div>
                    <h4 className="text-base font-bold text-[#4a3e3d] mb-2">
                      {comp.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#71605e] leading-relaxed font-semibold mt-2">
                    {comp.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 3:
      /* SLIDE 4: Project 1 - Overview */
      return (
        <div className="grid md:grid-cols-2 gap-8 items-center py-4">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 border border-emerald-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
              🎮 Representative Project 1
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#4a3e3d] font-display leading-tight">
                {PROJECT_1.title} 🍎
              </h3>
              <p className="text-xs text-amber-600 font-extrabold mt-1">프로젝트 개요 및 사양</p>
            </div>
            <div className="w-12 h-1 bg-emerald-300 rounded-full" />

            {/* Project Specs Grid */}
            <div className="divide-y divide-[#f7f0eb] border-y border-[#f3e6dd] bg-[#faf6f0]/40 p-4 rounded-2xl space-y-3">
              <div className="flex items-center justify-between text-xs py-1.5 font-bold">
                <span className="text-[#8b7978]">📅 진행 기간</span>
                <span className="text-[#4a3e3d] font-mono">{PROJECT_1.period}</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-3 py-1.5 font-bold">
                <span className="text-[#8b7978]">🎯 최종 목표</span>
                <span className="text-[#4a3e3d]">{PROJECT_1.goals}</span>
              </div>
              <div className="flex items-center justify-between text-xs pt-3 py-1.5 font-bold">
                <span className="text-[#8b7978]">👾 게임 장르</span>
                <span className="text-emerald-600 font-bold text-xs px-2.5 py-0.5 bg-emerald-550/10 border border-emerald-200 rounded-full bg-emerald-50">
                  {PROJECT_1.genre}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Visual game card gallery showcasing screenshots */}
            <div className="grid grid-cols-2 gap-3 w-full">
              {/* Image 1: Title Screen */}
              <div className="p-2 bg-white border-2 border-[#f3e6dd] rounded-[20px] shadow-sm relative overflow-hidden group">
                <span className="absolute top-3 left-3 z-10 bg-amber-50 text-[8px] text-amber-700 border border-amber-200 font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                  🎮 타이틀 로딩
                </span>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                  <img
                    src="/src/assets/images/food_delivery_rush_1780998827793.png"
                    alt="Food Delivery Rush Title"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[10px] text-[#4a3e3d] text-center font-bold mt-1.5">메인 타이틀 로비 🛵</p>
              </div>

              {/* Image 2: Gameplay Screen */}
              <div className="p-2 bg-white border-2 border-[#f3e6dd] rounded-[20px] shadow-sm relative overflow-hidden group">
                <span className="absolute top-3 left-3 z-10 bg-emerald-50 text-[8px] text-emerald-700 border border-emerald-200 font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                  🛵 3D 실행 화면
                </span>
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100">
                  <Project1GameplayImage />
                </div>
                <p className="text-[10px] text-[#4a3e3d] text-center font-bold mt-1.5">3D 주행 플레이 🍰</p>
              </div>
            </div>

            <div className="p-4 bg-[#faf6f0] border-2 border-[#f3e6dd] rounded-2xl text-center">
              <span className="text-[10.5px] font-bold text-[#a19290]">👾 게임 설계 의도</span>
              <p className="text-[11.5px] text-[#5c4a49] font-semibold leading-relaxed mt-1">
                바쁜 현실 배달 상황을 픽셀 및 Low-Poly 3D 어드벤처로 가공하여, 배달 기한 압박과 장애물을 극복해 점수를 쌓는 아케이드 방식 시뮬레이션입니다.
              </p>
            </div>
          </div>
        </div>
      );

    case 4:
      /* SLIDE 5: Project 1 - Roles, Outputs */
      return (
        <div className="grid md:grid-cols-12 gap-8 items-center py-2">
          <div className="md:col-span-6 space-y-5">
            <div>
              <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-200 px-3 py-1 rounded-full font-bold">
                ROLES & OUTPUTS 🧩
              </span>
              <h3 className="text-2xl font-bold text-[#4a3e3d] font-display mt-2">{PROJECT_1.title}</h3>
            </div>
            
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-[#a19290] uppercase tracking-wider">나의 담당 역할 🧸</h4>
              <div className="grid grid-cols-2 gap-2">
                {PROJECT_1.roles.map((role, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3 py-2 bg-white border border-[#f3e6dd] rounded-xl text-xs text-[#4a3e3d] font-extrabold shadow-sm">
                    <span className="text-emerald-500 shrink-0">✨</span>
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-[#a19290] uppercase tracking-wider flex items-center gap-1">
                자료 및 산출물 보조 📎 <span className="text-[9px] text-pink-500">(미리보기 지원)</span>
              </h4>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => onOpenDoc('Food Delivery Rush 발표 자료', PROJECT_1.outputs?.slides || '', 'slides')}
                  className="flex items-center gap-2 px-3 py-2 bg-[#faf6f0] hover:bg-pink-50 text-[#4a3e3d] border border-[#f3e6dd] hover:border-pink-300 rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  <Download className="w-3.5 h-3.5 text-pink-500" />
                  발표 자료 자료첨부
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            <Project1Gallery />
          </div>
        </div>
      );

    case 5:
      /* SLIDE 6: Project 1 - Lessons */
      return (
        <div className="space-y-6 text-center max-w-2xl mx-auto py-2">
          <div className="w-12 h-12 bg-emerald-50 border-2 border-emerald-200 text-emerald-500 flex items-center justify-center rounded-2xl mx-auto text-xl">
            🏆
          </div>
          <div>
            <span className="text-[10px] text-emerald-600 font-extrabold tracking-wider uppercase font-mono">LEAD PROJECT ① - LESSONS</span>
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display mt-2">이 프로젝트를 통해 배운 점 🌿</h3>
          </div>
          <div className="w-12 h-1 bg-emerald-300 mx-auto rounded-full" />

          <div className="grid sm:grid-cols-3 gap-4 text-left mt-4">
            {PROJECT_1.lessons.map((lesson, idx) => {
              const stickers = ['🌱', '🤝', '⚖️'];
              return (
                <div key={idx} className="p-5 bg-white border-2 border-[#f3e6dd] hover:border-pink-300 rounded-[24px] shadow-sm flex flex-col justify-between">
                  <span className="text-xl block mb-3">{stickers[idx] || '⭐'}</span>
                  <p className="text-xs sm:text-sm font-bold text-[#4a3e3d] leading-relaxed">{lesson}</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 6:
      /* SLIDE 7: Project 2 - Sony Headphone AD analysis, Binary Opposition */
      return (
        <div className="grid lg:grid-cols-12 gap-8 items-center py-2">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-600 border border-indigo-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
              🎧 Representative Project 2
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#4a3e3d] font-display leading-tight">{PROJECT_2.title} 📱</h3>
              <p className="text-xs text-indigo-500 font-extrabold mt-1">구조주의 매체 비평 실습</p>
            </div>
            <div className="w-12 h-1 bg-indigo-300 rounded-full" />
            
            <div className="space-y-2 text-xs">
              {PROJECT_2.details?.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-[#f3e6dd] shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                  <span className="font-extrabold text-[#4a3e3d]">{detail}</span>
                </div>
              ))}
            </div>

            <div className="p-3.5 bg-[#faf6f0]/60 border border-[#f3e6dd] rounded-2xl">
              <span className="text-[10px] text-[#a19290] block mb-1 font-bold">🐾 나의 역할</span>
              <p className="text-xs text-[#71605e] leading-relaxed font-bold mb-3">
                소니 헤드폰 광고 내에 은폐되어 있던 텍스트 이항 코드를 발굴하고 발표 자료를 심혈을 기울여 제작했습니다!
              </p>
              <button
                onClick={() => onOpenDoc('SONY 광고 영상 텍스트 분석', 'sony_headphone_ad.pptx', 'slides')}
                className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-pink-50 text-[#4a3e3d] border border-[#f3e6dd] hover:border-pink-300 rounded-xl text-xs font-bold transition-all shadow-sm w-full justify-center"
              >
                <Download className="w-3.5 h-3.5 text-pink-500" />
                발표용 PPT 자료첨부
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* The structural model graph as high-fidelity interactive component */}
            <BinaryOppositionGraph />
          </div>
        </div>
      );

    case 7:
      /* SLIDE 8: Project 2 - Lessons Learned */
      return (
        <div className="max-w-2xl mx-auto text-center space-y-6 py-4">
          <div className="w-14 h-14 bg-indigo-50 border-2 border-indigo-200 text-indigo-500 flex items-center justify-center rounded-[20px] mx-auto text-2xl font-bold">
            💡
          </div>
          <div>
            <span className="text-[10px] text-indigo-600 font-extrabold tracking-wider uppercase">LEAD PROJECT ② - VALUE INSIGHT</span>
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display mt-2">이 분석 프로젝트에서 배운 핵심 가치 🍩</h3>
          </div>
          <div className="w-12 h-1 bg-indigo-300 mx-auto rounded-full" />
          
          <div className="bg-white border-2 border-[#f3e6dd] rounded-[28px] p-8 relative overflow-hidden shadow-sm">
            <div className="absolute top-2 left-6 text-7xl font-serif text-pink-200/45 leading-none select-none">&#x201C;</div>
            <p className="text-base sm:text-lg font-bold text-[#4a3e3d] leading-relaxed relative z-10 px-4">
              {PROJECT_2.lessons[0]}
            </p>
            <div className="absolute bottom-2 right-6 text-7xl font-serif text-pink-200/45 leading-none select-none">&#x201D;</div>
          </div>
        </div>
      );

    case 8:
      /* SLIDE 9: Project 3 - Brand Marketing */
      return (
        <div className="grid md:grid-cols-2 gap-8 items-center py-4">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1 bg-amber-50 text-amber-600 border border-amber-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
              🔥 Representative Project 3
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#4a3e3d] font-display leading-tight">{PROJECT_3.title} 🍜</h3>
              <p className="text-xs text-amber-600 font-extrabold mt-1">{PROJECT_3.goals}</p>
            </div>
            <div className="w-12 h-1 bg-amber-400 rounded-full" />

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#a19290] uppercase tracking-wider">기획 핵심 과제 및 아이디어 🍪</h4>
              <div className="space-y-2">
                {PROJECT_3.details?.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3.5 bg-white border border-[#f3e6dd] rounded-2xl text-xs text-[#5c4a49] font-bold shadow-sm">
                    <span className="w-5 h-5 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center font-bold text-[10px] text-amber-700 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-semibold leading-relaxed">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center flex-col items-center">
            {/* Real marketing poster with rounded borders and responsive design */}
            <div className="aspect-[4/5] bg-white border-2 border-[#f3e6dd] rounded-[28px] overflow-hidden relative group p-1.5 shadow-sm max-w-sm w-full">
              <img
                src="/src/assets/images/jin_and_jini_supporters_1781019938017.png"
                alt="Go-To-JIN with 진앤지니 18기 홍보포스터"
                className="w-full h-full object-cover rounded-[22px] border border-[#f5ebe1]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-5 right-5 bg-white border border-[#f3e6dd] text-[9.5px] text-amber-600 font-extrabold px-2.5 py-1 rounded-full shadow-sm">
                진앤지니 18기 마케팅 포스터 🍜
              </div>
            </div>
          </div>
        </div>
      );

    case 9:
      /* SLIDE 10: Project 3 - Roles & Lessons */
      return (
        <div className="space-y-6 py-2">
          <div className="text-center md:text-left">
            <span className="text-[10px] bg-amber-50 text-amber-600 border border-amber-200 px-3 py-1 rounded-full font-bold">
              ROLE & EXPERIENCES 📝
            </span>
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display mt-2">{PROJECT_3.title}</h3>
            <div className="w-12 h-1 bg-amber-400 rounded-full mt-3 max-md:mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Left: Role Card */}
            <div className="p-5 bg-white border-2 border-[#f3e6dd] rounded-[24px] shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">👩‍💻</span>
                <h4 className="text-sm font-bold text-[#4a3e3d]">나의 역할 범위</h4>
              </div>
              <div className="space-y-2">
                {PROJECT_3.roles.map((role, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 px-3 bg-[#faf6f0]/55 rounded-xl text-xs text-[#4a3e3d] border border-[#f3e6dd] font-semibold">
                    <span className="text-pink-500">✨</span>
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Lessons Card */}
            <div className="p-5 bg-white border-2 border-[#f3e6dd] rounded-[24px] shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">🌿</span>
                <h4 className="text-sm font-bold text-[#4a3e3d]">이 프로젝트를 통해 배운 점</h4>
              </div>
              <div className="space-y-2">
                {PROJECT_3.lessons.map((lesson, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 px-3 bg-[#faf6f0]/55 rounded-xl text-xs text-[#4a3e3d] border border-[#f3e6dd] font-semibold">
                    <span className="text-[#8b5e3c]">🧸</span>
                    <span>{lesson}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 10:
      /* SLIDE 11: Content Creation Experience (PPT, Poster, Logo) */
      return (
        <div className="space-y-6 py-2">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display">콘텐츠 제작 경험 🎨</h3>
            <span className="text-xs text-[#a19290] font-bold uppercase block mt-1">Creative Content Artifacts</span>
            <div className="w-12 h-1 bg-pink-300 rounded-full mt-3 max-md:mx-auto" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {CREATIVE_EXPERIENCE.map((exp, idx) => {
              const icons = ['📑', '🖼️', '🎨'];
              return (
                <div key={idx} className="p-3 bg-white border-2 border-[#f3e6dd] rounded-[24px] flex flex-col justify-between group relative overflow-hidden shadow-sm">
                  <div className="aspect-[4/3] bg-[#faf6f0] rounded-2xl overflow-hidden mb-3 border border-[#f5ebe1] relative">
                    <img
                      src={exp.image}
                      alt={exp.type}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 left-2 bg-white/95 border border-[#f3e6dd] p-1 px-2.5 rounded-full text-xs font-bold shadow-sm">
                      {icons[idx]} {exp.type}
                    </div>
                  </div>
                  <div className="px-1.5 space-y-1 mt-1">
                    <h4 className="text-sm font-bold text-[#4a3e3d] inline-flex items-center gap-1.5">
                      {exp.type}
                    </h4>
                    <p className="text-xs text-[#71605e] leading-relaxed font-semibold">{exp.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 11:
      /* SLIDE 12: Tool stack (with visual graphs) */
      return (
        <div className="space-y-6 py-2">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display">사용 가능 툴 역량 🛠️</h3>
            <span className="text-xs text-[#a19290] font-bold uppercase block mt-1">Software Skill Index</span>
            <div className="w-12 h-1 bg-pink-300 rounded-full mt-3 max-md:mx-auto" />
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {TOOLS.map((tool, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredTool(idx)}
                onMouseLeave={() => setHoveredTool(null)}
                className="p-5 bg-white border-2 border-[#f3e6dd] hover:border-pink-300 rounded-[24px] transition-all duration-300 relative group shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-sm font-bold text-[#4a3e3d]">{tool.name}</span>
                    {/* Custom colored icon bullet */}
                    <div className="w-3.5 h-3.5 rounded-full border border-white shadow-sm flex items-center justify-center text-[7px]" style={{ backgroundColor: tool.color }} />
                  </div>

                  {/* Rating bar */}
                  <div className="h-2.5 bg-[#fdfaf6] rounded-full overflow-hidden mb-4 border border-[#e8dcd0]">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${(tool.stars / 5) * 100}%`,
                        backgroundColor: tool.color,
                      }}
                    />
                  </div>

                  {/* Stars visual representation */}
                  <div className="flex items-center gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <span
                        key={starIdx}
                        className={`text-[12px] ${
                          starIdx < tool.stars ? 'font-bold' : 'text-slate-205'
                        }`}
                        style={{ color: starIdx < tool.stars ? tool.color : '#e1d4c8' }}
                      >
                        ★
                      </span>
                    ))}
                    <span className="text-[10px] font-bold ml-1.5 text-amber-700">
                      {tool.stars}/5
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-[#71605e] font-semibold leading-relaxed">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      );

    case 12:
      /* SLIDE 13: Activities & Experience */
      return (
        <div className="space-y-6 py-2">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display">활동 및 경험 🎈</h3>
            <span className="text-xs text-[#a19290] font-bold uppercase block mt-1">Activities & Engagement</span>
            <div className="w-12 h-1 bg-pink-300 rounded-full mt-3 max-md:mx-auto" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACTIVITIES.map((act, idx) => {
              const labels = ['👥', '📢', '🏆', '⭐'];
              return (
                <div key={idx} className="p-5 bg-white border-2 border-[#f3e6dd] hover:border-pink-300 rounded-[24px] relative overflow-hidden flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[11px] font-bold text-[#a19290] block mb-3">{labels[idx] || '📝'} // {act.category}</span>
                    <div className="space-y-2 mt-2">
                      {act.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-center gap-2 text-xs text-[#5c4a49] font-bold bg-[#faf6f0]/60 p-2.5 rounded-xl border border-[#f5ebe1] shadow-sm">
                          <span className="w-2 h-2 rounded-full bg-pink-300 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 13:
      /* SLIDE 14: Growth Process */
      return (
        <div className="grid md:grid-cols-12 gap-8 items-center max-w-4xl mx-auto py-4">
          <div className="md:col-span-4 text-center md:text-left flex flex-col justify-center max-md:items-center">
            <div className="w-14 h-14 rounded-[22px] bg-pink-550/10 bg-pink-50 border-3 border-pink-200 text-pink-500 flex items-center justify-center mb-4 text-2xl shadow-sm">
              🌱
            </div>
            <h3 className="text-2xl font-bold text-[#4a3e3d] font-display">성장 과정</h3>
            <span className="text-xs text-amber-600 font-extrabold tracking-wider block mt-1">Growth & Philosophy</span>
            <div className="w-12 h-1 bg-pink-300 rounded-full mt-3" />
          </div>
          <div className="md:col-span-8 bg-white border-2 border-[#f3e6dd] p-6 md:p-8 rounded-[28px] shadow-sm">
            <p className="text-base text-[#4a3e3d] leading-relaxed font-semibold">
              {GROWTH_PROCESS}
            </p>
          </div>
        </div>
      );

    case 14:
      /* SLIDE 15: Conclusion */
      return (
        <div className="text-center py-10 max-w-2xl mx-auto space-y-8">
          <div className="w-18 h-18 rounded-full bg-pink-50 border-3 border-pink-250 flex items-center justify-center mx-auto shadow-md animate-bounce-gentle">
            <span className="text-2xl">🧸</span>
          </div>
          
          <div className="space-y-4">
            <span className="text-[11px] text-pink-500 font-extrabold tracking-widest block uppercase">CONCLUSION 💌</span>
            <h2 className="text-2xl md:text-3xl font-display font-black text-[#332222] tracking-tight leading-snug px-4">
              &ldquo;{CONCLUSION}&rdquo;
            </h2>
          </div>

          <div className="w-16 h-1 bg-gradient-to-r from-pink-300 via-amber-300 to-indigo-300 mx-auto rounded-full" />

          {/* Adorable email details */}
          <div className="inline-flex items-center gap-2.5 px-5 py-3 bg-white border-2 border-pink-200 text-pink-700 rounded-full text-xs font-bold shadow-md">
            <span className="animate-spin text-sm">🌸</span>
            <span>이메일 문의: {PERSONAL_INFO.email}</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}
