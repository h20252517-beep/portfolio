import React, { useState, useEffect } from 'react';
import { 
  X, 
  Download, 
  Share2, 
  Eye, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Layers, 
  Flame, 
  Gamepad2, 
  Award, 
  Users, 
  Settings, 
  AlertCircle, 
  HelpCircle,
  Clock,
  BookOpen,
  MapPin,
  Compass,
  Star,
  Target
} from 'lucide-react';

interface DocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  fileName: string;
  fileType: 'docs' | 'slides';
  author: string;
}

export default function DocumentModal({
  isOpen,
  onClose,
  title,
  fileName,
  fileType,
  author,
}: DocumentModalProps) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'reader' | 'info'>(fileType === 'slides' ? 'reader' : 'info');

  const isSonyDetails = fileName.toLowerCase().includes('sony') || title.toLowerCase().includes('sony');
  const totalSlides = isSonyDetails ? 24 : 15;

  // Reset active slide when document changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveSlide(0);
    }
  }, [isOpen, fileName]);

  // Handle keyboard shortcut for interactive slides reader
  useEffect(() => {
    if (!isOpen || viewMode !== 'reader') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % totalSlides);
      } else if (e.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, viewMode, totalSlides]);

  if (!isOpen) return null;

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 2500);
  };

  const handleShare = () => {
    setCopiedSuccess(true);
    try {
      navigator.clipboard.writeText(`https://portfolio2026.example.com/files/${fileName}`);
    } catch (err) {}
    setTimeout(() => {
      setCopiedSuccess(false);
    }, 2500);
  };

  // Helper inside the slides viewer for navigation
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % totalSlides);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  const renderSonySlide = () => {
    switch (activeSlide) {
      case 0:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="absolute top-6 right-6 w-16 h-16 rounded-full border border-gray-400 opacity-20 flex items-center justify-center">
              <span className="text-xs text-gray-500">→</span>
            </div>
            
            <div className="self-start">
              <span className="bg-[#e2ff5d] text-[#1a1a1a] border border-[#1a1a1a] font-black px-2.5 py-1 rounded shadow-[2.5px_2.5px_0_#1a1a1a] text-[9.5px] uppercase">
                영상제작입문 • SONY 광고 분석
              </span>
            </div>

            <div className="my-auto text-left max-w-lg mb-4">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] tracking-tight leading-tight mb-4 select-none">
                <span className="bg-[#e2ff5d] px-2 py-0.5 border border-[#1a1a1a] rounded shadow-sm inline-block mr-1">SONY</span> 광고 영상
                <br />
                텍스트 분석 🎧
              </h1>
              <p className="text-[11px] font-bold text-gray-500">&gt; 구조주의 이항대립 분석과 시그널 추적 • 7조 럭키조신드롬</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-dashed border-gray-200">
              <div className="text-[10px] font-bold text-gray-400">
                발표 기획자 <span className="text-[#1a1a1a] font-extrabold">김서연</span> (김민겸, 박준우, 김다은)
              </div>
              <div className="bg-gray-100 border border-gray-200 text-[9px] font-bold px-2 py-0.5 rounded text-gray-600">
                CLASS: DIGITAL MEDIA
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="text-[10px] font-bold text-gray-400 font-mono">SONY COGNITIVE SECTOR</span>
              <span className="text-[10px] font-bold text-amber-600">CONTENTS 📑</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-auto">
              <div className="md:col-span-4 text-left">
                <div className="inline-flex p-1.5 bg-[#e2ff5d] border border-[#1a1a1a] rounded-lg mb-2">
                  💡
                </div>
                <h2 className="text-2xl font-extrabold text-[#1a1a1a] leading-none mb-1">
                  CONTENTS
                </h2>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                  Table of Contents
                </p>
              </div>

              <div className="md:col-span-8 grid grid-cols-2 gap-1 max-h-[190px] overflow-y-auto pr-1">
                {[
                  { id: '1', text: '빠른 화면 전환' },
                  { id: '2', text: '타이트한 프레이밍' },
                  { id: '3', text: '원형 이미지 반복' },
                  { id: '4', text: '주인공 시선 유도' },
                  { id: '5', text: '의상과 외형 대비' },
                  { id: '6', text: '이항대립 구조' },
                  { id: '7', text: '색상 상징' },
                  { id: '8', text: '모티브' },
                  { id: '9', text: '장면별 세부 분석' },
                ].map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between bg-white border border-gray-250 py-1 px-2 rounded text-[9.5px] font-extrabold text-[#1a1a1a]"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="bg-[#1a1a1a] text-white text-[8px] px-1 rounded">
                        {item.id}
                      </span>
                      <span>{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-right border-t border-gray-100 pt-1 text-[9px] text-gray-400 font-bold">
              SONY AD ANALYSIS • PAGE 2
            </div>
          </div>
        );

      case 2:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 01
              </span>
              <span className="text-xs font-bold text-indigo-500">빠른 화면 전환과 역동적인 편집 ⚡</span>
            </div>

            <div className="my-auto space-y-3.5">
              <div className="bg-[#e2ff5d]/25 border-l-4 border-[#e2ff5d] p-3 rounded-r-xl">
                <span className="text-[10px] font-extrabold text-[#1a1a1a] bg-[#e2ff5d] px-1.5 py-0.5 rounded border border-[#1a1a1a]/30 mb-1.5 inline-block">분석 키워드</span>
                <p className="text-xs font-black text-[#1a1a1a]">
                  빠른 컷 | 리듬감 | 속도감 | 집중력 유지
                </p>
              </div>

              <p className="text-[11px] font-extrabold text-gray-600 leading-relaxed">
                밀도 높은 컷 분할과 빠른 템포의 분해 가공을 통해, 도서관 내의 누적되는 잡음과 방해 요소를 긴박감 넘치게 조립하며 집중력을 극한으로 조율합니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>3</span>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 02
              </span>
              <span className="text-xs font-bold text-rose-500">타이트한 프레이밍 📱</span>
            </div>

            <div className="my-auto space-y-3.5">
              <div className="bg-rose-50 border-l-4 border-rose-450 p-3 rounded-r-xl">
                <span className="text-[10px] font-extrabold text-rose-800 bg-rose-100 px-1.5 py-0.5 rounded mb-1.5 inline-block">화면 구도 설계</span>
                <p className="text-xs font-black text-rose-900">
                  클로즈업, 심리적 갇힘, 답답함, 압박감 도출
                </p>
              </div>

              <p className="text-[11px] font-extrabold text-gray-600 leading-relaxed">
                인물의 시선, 벌려진 입술, 마찰되는 손끝 등을 극단적으로 타이트하게 근접시키는 클로즈업을 사용하여, 인물이 처한 환경의 규제와 깊은 고립의 답답함을 효과적으로 전달합니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>4</span>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 03
              </span>
              <span className="text-xs font-bold text-emerald-600">원형 이미지의 반복 ⭕</span>
            </div>

            <div className="my-auto space-y-3.5">
              <div className="bg-emerald-50 border-l-4 border-emerald-450 p-3 rounded-r-xl">
                <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded mb-1.5 inline-block">기호 결합</span>
                <p className="text-xs font-black text-emerald-900">
                  원형, 순환, 갇힘, 차단, 보호막
                </p>
              </div>

              <p className="text-[11px] font-extrabold text-gray-600 leading-relaxed">
                시계의 둥근 판넬, 크게 부풀어 오르는 풍선껍질, 그리고 귀를 덮어 외기를 격리시키는 소니 헤드폰에 이르기까지 구형 이미지를 반복하여, 굴레 같은 상태와 완벽한 차보호 차단을 표출합니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>5</span>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 04
              </span>
              <span className="text-xs font-bold text-sky-600">주인공의 시선 유도 👀</span>
            </div>

            <div className="my-auto space-y-3.5">
              <div className="bg-sky-50 border-l-4 border-sky-450 p-3 rounded-r-xl">
                <span className="text-[10px] font-extrabold text-sky-800 bg-sky-100 px-1.5 py-0.5 rounded mb-1.5 inline-block">시각 동선 트래킹</span>
                <p className="text-xs font-black text-sky-900">
                  시선 이동 | 관객 몰입 | 스트레스 동기화
                </p>
              </div>

              <p className="text-[11px] font-extrabold text-gray-600 leading-relaxed">
                인물의 눈동자 움직임을 촘촘히 좇아가며 관람객의 초점을 흐트러뜨림으로써, 인물이 가지는 청각적 초조함과 압력을 시각적으로 교차 연결시킵니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>6</span>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 05
              </span>
              <span className="text-xs font-bold text-amber-600">의상과 외형의 대비 🧥</span>
            </div>

            <div className="my-auto space-y-3">
              <div className="bg-amber-50 border-l-4 border-amber-450 p-3 rounded-r-xl">
                <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded">시각적 대비</span>
                <p className="text-[10.5px] font-extrabold text-amber-900 mt-1">
                  주인공과 주변 인물의 의상 대비를 활용하여 소음과 집중에 깊이를 더합니다.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-1">
                <div className="bg-white border border-gray-250 p-2 rounded-lg text-left">
                  <span className="text-[8.5px] font-mono font-bold text-white bg-slate-800 px-1.5 py-0.5 rounded inline-block mb-1">주인공 (초록색 차분함)</span>
                  <p className="text-[9.5px] text-gray-500 font-bold leading-normal">공간 속의 집중력 유지와 내면의 고요함을 반영하는 시각화.</p>
                </div>
                <div className="bg-white border border-gray-250 p-2 rounded-lg text-left">
                  <span className="text-[8.5px] font-mono font-bold text-white bg-pink-600 px-1.5 py-0.5 rounded inline-block mb-1">주변인 (자극적 패턴)</span>
                  <p className="text-[9.5px] text-gray-500 font-bold leading-normal">집중을 어지럽히는 과격하고 요란스런 주변 노이즈의 외형적 투영.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>7</span>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-1.5">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 06
              </span>
              <span className="text-xs font-bold text-[#1a1a1a]">구조주의 이항대립 (Binary Opposition) 🎯</span>
            </div>

            <div className="my-auto space-y-2 max-h-[220px] overflow-y-auto pr-1">
              {[
                { label: '도서관 ↔ 소음', text: '정적이어야 할 도서관에서 소음이 극대화되는 모순적 환경을 빌려 소음 차단의 절박함을 유도.' },
                { label: '화려함 ↔ 정적', text: '원색 및 움직임 가득한 타인들과, 미동 없는 주인공의 색상 대비로 소음 침입 장치를 대치화.' },
                { label: '기존 ↔ 변화', text: '헤드폰 장착을 매개로 삼아 시끄러운 카오스를 완전한 침묵과 초집중 텔레포트 상태로 탈바꿈.' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-gray-200 p-2 py-1.5 rounded-xl shadow-sm">
                  <h4 className="text-[10px] sm:text-[10.5px] font-black text-[#1a1a1a] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    {item.label}
                  </h4>
                  <p className="text-[9px] sm:text-[9.5px] text-gray-500 font-bold leading-normal mt-0.5 ml-3">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>8</span>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 07
              </span>
              <span className="text-xs font-bold text-[#1a1a1a]">색상 상징 (Color Semiotics) 🎨</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 my-auto">
              {[
                { theme: 'bg-emerald-50 text-emerald-800 border-emerald-200', title: '초록 (분노)', text: '안정을 바라는 마음 이면의 억눌린 초조함' },
                { theme: 'bg-gray-50 text-gray-800 border-gray-200', title: '흰색 (정적, 집중)', text: '평화, 완벽한 몰입 및 노이즈 오프' },
                { theme: 'bg-rose-50 text-rose-800 border-rose-200', title: '빨강·갈색•주황', text: '집중을 깨는 도서관 내 소음 발생' },
                { theme: 'bg-amber-50 text-amber-800 border-amber-200', title: '노랑 (경고, 위험)', text: '마감에 쫓기는 위태로운 마인드셋' },
              ].map((colorObj, idx) => (
                <div key={idx} className={`p-2 border border-gray-100 rounded-xl text-center flex flex-col justify-between ${colorObj.theme}`}>
                  <span className="text-[9px] font-mono font-black block border-b pb-1 mb-1 border-gray-200/50">{colorObj.title}</span>
                  <p className="text-[8.5px] leading-tight font-extrabold">{colorObj.text}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>9</span>
            </div>
          </div>
        );

      case 9:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                SECTION 08
              </span>
              <span className="text-xs font-bold text-[#1a1a1a]">영화적 / 예술적 모티브 오마주 🍩</span>
            </div>

            <div className="my-auto grid grid-cols-2 gap-3.5">
              <div className="bg-white border border-gray-200 p-3 rounded-2xl shadow-sm">
                <span className="text-[10px] font-black text-amber-600 block mb-1">영화 ‘세븐’ 오마주</span>
                <p className="text-[10.5px] font-bold text-gray-600 leading-normal">
                  어두운 도서관 스케일 속 밝은 스탠드 조명 아래 인물만 조명하여 밀실적 소외와 집중의 비장함을 수려하게 묘사.
                </p>
              </div>
              <div className="bg-white border border-gray-200 p-3 rounded-2xl shadow-sm">
                <span className="text-[10px] font-black text-rose-500 block mb-1">살바도르 달리 ‘기억의 지속’</span>
                <p className="text-[10.5px] font-bold text-gray-600 leading-normal">
                  틀을 깨고 왜곡된 시계 형상을 투사하여, 마감 직전의 가시적 시간 인지를 주관적인 불안 가치로 왜곡 극대화.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>10</span>
            </div>
          </div>
        );

      case 10:
        return (
          <div className="h-full w-full bg-[#f2fcf5] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-emerald-250 pb-2">
              <span className="bg-emerald-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 01 (0:00)
              </span>
              <span className="text-xs font-bold text-emerald-800">장면별 분석 - 초록 조명의 도서관 🟢</span>
            </div>

            <div className="my-auto space-y-3">
              <h3 className="text-base sm:text-lg font-black text-[#1a1a1a]">초록톤의 지배적 프레인 진입</h3>
              <div className="p-3 bg-white border border-emerald-200 rounded-xl space-y-1">
                <p className="text-[9.5px] font-black text-emerald-600">✓ 초록톤 조명 | 집중 공간 진입 | 그린 필터</p>
                <p className="text-[10.5px] font-extrabold text-gray-600 leading-normal">
                  도서관 특유의 안정과 고립을 초록빛 톤 조명으로 감싸 연출하며, 인물이 초반부에 수호하고자 했던 '완연한 정적' 상태를 조각합니다.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-emerald-100 pt-1.5 text-[9px] text-emerald-600 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>11</span>
            </div>
          </div>
        );

      case 11:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 02 (0:05)
              </span>
              <span className="text-xs font-bold text-[#1a1a1a]">장면별 분석 - 마감 임박 시계 ⏰</span>
            </div>

            <div className="my-auto space-y-3">
              <h3 className="text-base sm:text-lg font-black text-amber-700">시계 11:40의 의미</h3>
              <div className="p-3 bg-white border border-amber-200 rounded-xl space-y-1">
                <p className="text-[9.5px] font-black text-amber-800">✓ 마감 임박 (20분 전) | 정밀 초침 소리 | 긴장의 베이스 템포 형성</p>
                <p className="text-[10.5px] font-extrabold text-gray-600 leading-normal">
                  바늘 시계 가동과 함께 뒤따르는 규칙적인 틱톡 초침 사운드는 앞으로 고조될 시간적 소음 압력의 기초 장치를 구성합니다.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>12</span>
            </div>
          </div>
        );

      case 12:
        return (
          <div className="h-full w-full bg-[#fffbf4] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-amber-200 pb-2">
              <span className="bg-amber-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 03 (0:10~0:12)
              </span>
              <span className="text-xs font-bold text-amber-800">장면별 분석 - 껌 터지는 소리와 쉿 🧼</span>
            </div>

            <div className="my-auto space-y-3">
              <h3 className="text-base sm:text-lg font-black text-[#1a1a1a]">풍선껌과 사서의 쉿</h3>
              <div className="p-3 bg-white border border-amber-200 rounded-xl space-y-1">
                <p className="text-[9.5px] font-black text-amber-700">✓ 고요함을 깨는 첫 번째 균열 | 역성적 소음 소리 대립</p>
                <p className="text-[10.5px] font-extrabold text-gray-600 leading-normal">
                  사서의 새침하고 모순적인 "쉿!" 명령음과 둥글게 터지는 풍선껌의 찰나적 소음은 무균에 가깝던 정지된 고요함을 일시에 분열시킵니다.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-amber-100 pt-1.5 text-[9px] text-amber-600 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>13</span>
            </div>
          </div>
        );

      case 13:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 04 (0:18~0:20)
              </span>
              <span className="text-xs font-bold text-[#1a1a1a]">장면별 분석 - 자극 물질 누적 🖍️</span>
            </div>

            <div className="my-auto space-y-3">
              <h3 className="text-base font-black text-[#1a1a1a]">연필 필기음과 책넘김 소음</h3>
              <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-extrabold text-[#1a1a1a]">
                <div className="p-2 bg-rose-50 border border-rose-150 rounded-xl">
                  <span className="text-rose-500 block mb-0.5">연필 사각 (0:18)</span>
                  <p className="text-[8.5px] text-gray-500 font-bold">귓전을 극도로 예민하게 마찰</p>
                </div>
                <div className="p-2 bg-amber-50 border border-amber-150 rounded-xl">
                  <span className="text-amber-600 block mb-0.5">책장 바람 (0:19)</span>
                  <p className="text-[8.5px] text-gray-500 font-bold">팔락이는 불규칙한 피크 파형</p>
                </div>
                <div className="p-2 bg-emerald-50 border border-emerald-150 rounded-xl">
                  <span className="text-emerald-600 block mb-0.5">색 대비 (0:20)</span>
                  <p className="text-[8.5px] text-gray-500 font-bold">초록과 주홍빛의 자극적 마찰</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>14</span>
            </div>
          </div>
        );

      case 14:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 05 (0:22)
              </span>
              <span className="text-xs font-bold text-[#1a1a1a]">장면별 분석 - dutch tilt 기법 ⚖️</span>
            </div>

            <div className="my-auto space-y-2.5 text-left">
              <h3 className="text-base sm:text-lg font-black text-[#1a1a1a]">캔티드 앵글 (Canted Angle)</h3>
              <p className="text-xs font-extrabold text-rose-500">✓ 0:22 | 심리적 불균형 전치 기법</p>
              <p className="text-[10.5px] text-gray-500 font-bold leading-relaxed">
                안정 수평 프레임을 기우뚱하게 인위 왜곡하는 캔티드를 투사해, 엉망이 된 내적 평정과 흔들리는 주인공의 스트레스 한계선을 효과적으로 상징화합니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>15</span>
            </div>
          </div>
        );

      case 15:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 06 (0:24~25)
              </span>
              <span className="text-xs font-bold text-[#1a1a1a]">장면별 분석 - 청각 가중 📻</span>
            </div>

            <div className="my-auto space-y-2.5 text-left">
              <h3 className="text-base sm:text-lg font-black text-[#1a1a1a]">소음의 빌드업 (향해 달리기)</h3>
              <p className="text-xs font-semibold text-rose-500">✓ 풍선껌 부작 + 손톱 긁힘의 오버랩</p>
              <p className="text-[10.5px] text-gray-500 font-bold leading-relaxed">
                바늘 긁기처럼 여인의 풍선껌과 손톱 타자음이 교묘하게 합성 중첩되어 청각적 고통의 부하 한계를 향해 폭발적 속도로 질주합니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>16</span>
            </div>
          </div>
        );

      case 16:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 07 (0:26~28)
              </span>
              <span className="text-xs font-bold text-gray-800">장면별 분석 - 사선의 폭력 Stamp 📂</span>
            </div>

            <div className="my-auto space-y-2.5 text-left">
              <h3 className="text-base sm:text-lg font-black text-[#1a1a1a]">쿵쿵 박히는 스탬핑 (0:26~28)</h3>
              <p className="text-xs font-semibold text-indigo-500">✓ 사서의 인장 격타 소리 점진 가속</p>
              <p className="text-[10.5px] text-gray-500 font-bold leading-relaxed">
                관리와 안락의 주체인 사서가 도장 인장을 바닥에 사정없이 찍으며 내는 충격 패턴음은, 침묵해야 할 방이 소음의 진앙으로 배반하는 상황을 위트 있게 폭로합니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>17</span>
            </div>
          </div>
        );

      case 17:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 08 (0:29~34)
              </span>
              <span className="text-xs font-bold text-gray-800">장면별 분석 - 카오스 임계 ⚙️</span>
            </div>

            <div className="my-auto space-y-3">
              <h3 className="text-base sm:text-lg font-black text-rose-500">청각적 포화 수치 달성 (0:29~34)</h3>
              <div className="bg-rose-50/50 border border-rose-200 rounded-xl p-3 text-[10px] font-bold text-rose-900 space-y-1">
                <p>• 사서의 책 가방 마찰 소리 극대화</p>
                <p>• 주변인들의 볼펜 튕김, 시계 톱니 시그널 동시 결합</p>
                <p>• 복잡한 노이즈 음들이 오버스케일로 뒤섞여 팽창해감</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>18</span>
            </div>
          </div>
        );

      case 18:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 09 (0:35)
              </span>
              <span className="text-xs font-bold text-gray-800">장면별 분석 - 클로즈업 극화 👁️</span>
            </div>

            <div className="my-auto space-y-2.5 text-left">
              <h3 className="text-base sm:text-lg font-black text-[#1a1a1a]">익스트림 클로즈업 (0:35)</h3>
              <p className="text-xs font-semibold text-amber-600 font-mono">✓ FOCUS POINT: 스트레스 축축성, 집중의 융해</p>
              <p className="text-[10.5px] text-gray-500 font-bold leading-relaxed">
                인물의 얼굴을 가득 가두는 줌인은 한계 압력에 수렴해가는 인내 전초를 압축 묘사하며, 관객 또한 옴짝달싹 못 하는 답답한 밀실 스트레스를 체득케 만듭니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>19</span>
            </div>
          </div>
        );

      case 19:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-255 pb-2">
              <span className="bg-[#1a1a1a] text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 10 (0:36~40)
              </span>
              <span className="text-xs font-bold text-amber-700">장면별 분석 - 파국 직전 ⚠️</span>
            </div>

            <div className="my-auto space-y-3">
              <h3 className="text-base sm:text-lg font-black text-amber-900">노란 책의 중력식 추락</h3>
              <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-xl space-y-1">
                <p className="text-[9.5px] font-black text-amber-800">✓ 경보색(노랑) 낙하 운동 | 감각 전소와 사서 사운드 충돌</p>
                <p className="text-[10.5px] font-extrabold text-[#71605e] leading-normal">
                  경고와 아슬함을 상징하는 '노란색' 무거운 서적이 책상 표면 아래로 속절없이 격추하는 슬로우모션은, 인물 내부의 자제력이 결국 수명을 다했다는 붕괴 서막을 이룹니다.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>20</span>
            </div>
          </div>
        );

      case 20:
        return (
          <div className="h-full w-full bg-[#fbfbfb] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-200 pb-2">
              <span className="bg-rose-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 11 (0:41~45)
              </span>
              <span className="text-xs font-bold text-rose-800">장면별 분석 - 완연한 붕괴 💥</span>
            </div>

            <div className="my-auto space-y-2 text-left">
              <h3 className="text-base sm:text-lg font-black text-[#1a1a1a]">폭주와 패닉 (0:41~45)</h3>
              <p className="text-xs font-black text-rose-500">✓ 초정밀 광속 교차 몽타주 편집</p>
              <p className="text-[10.5px] text-gray-500 font-bold leading-relaxed">
                파열하는 시계 톱니, 어긋나는 눈동자 템포를 스치듯 빠르게 교차 몽타주 편집함으로써 소음이 극한을 뚫고 사방으로 널을 뛰며 주인공을 한계 파국으로 몰아가는 카오티칼 무드를 형성화합니다.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-1.5 text-[9px] text-gray-400 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>21</span>
            </div>
          </div>
        );

      case 21:
        return (
          <div className="h-full w-full bg-[#f2fcf5] border-4 border-[#1a1a1a] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-emerald-250 pb-2">
              <span className="bg-emerald-500 text-white text-[8px] font-extrabold px-1.5 py-0.5 rounded">
                scene 12 (0:49~54)
              </span>
              <span className="text-xs font-bold text-emerald-800">장면별 분석 - 디바이스 해결 🎧</span>
            </div>

            <div className="my-auto space-y-3">
              <h3 className="text-base sm:text-lg font-black text-emerald-900">헤드폰 접촉과 녹색 대배경</h3>
              <div className="p-3 bg-white border border-emerald-200 rounded-xl space-y-1">
                <p className="text-[9.5px] font-black text-emerald-700">✓ 노이즈 캔슬레이션 침묵 가동 | 안정화로의 복귀</p>
                <p className="text-[10.5px] font-extrabold text-gray-600 leading-normal">
                  소니 노이즈 캔슬링 헤드폰을 귀에 얹자 소란이 완벽히 가라앉고, 시끄럽던 체크 패턴의 주변인들 대신 다시 그윽한 아늑함의 초록 기운과 아늑한 국부 황색 불빛이 편안히 수놓아지며 침묵 대립을 안온하게 완성합니다.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-emerald-150 pt-1.5 text-[9px] text-emerald-600 font-bold">
              <span>영상제작입문 • SONY AD ANALYSIS</span>
              <span>22</span>
            </div>
          </div>
        );

      case 22:
        return (
          <div className="h-full w-full bg-[#111111] border-4 border-gray-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden select-none text-white animate-fade-in">
            <div className="self-start">
              <span className="text-gray-500 text-[10px] font-black font-sans tracking-widest block mb-1">BRAND SLOGAN</span>
            </div>

            <div className="my-auto text-left space-y-3.5">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-sans text-white leading-none">
                <span className="bg-[#e2ff5d] text-[#1a1a1a] px-3 py-1 rounded inline-block">Find your focus.</span>
              </h1>
              <p className="text-[11px] text-gray-400 font-bold leading-normal">
                &gt; 정적, 완전한 집중, 흰색 로고로 광고 메시지와 브랜드 가치를 미니멀하고 단호하게 직각 전달.
              </p>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-gray-900 text-[10px] text-gray-500 font-bold">
              <span>SONY NOISE CANCELLING AD 2026</span>
              <span>23</span>
            </div>
          </div>
        );

      case 23:
        return (
          <div className="h-full w-full bg-[#fcfbf9] border-4 border-[#1a1a1a] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="absolute top-6 left-6 grid grid-cols-4 gap-1 opacity-10">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="w-2 h-2 bg-gray-500 rounded" />
              ))}
            </div>

            <div className="my-auto text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-[#e2ff5d] border border-[#1a1a1a] rounded-full text-lg shadow-[2px_2px_0_#1a1a1a]">
                🌸
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1a1a1a] tracking-tight">감사합니다</h2>
              <p className="text-xs text-gray-400 font-extrabold tracking-wide">
                SONY 광고 영상 구조주의 텍스트 분석 자료 끝 • 7조 럭키조신드롬
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-[9px] text-[#a19290] font-bold uppercase tracking-wider font-sans">
              <span>PRESENTATION END</span>
              <span>24</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // Render highly customized styled slides matching the exact design and OCR copy provided
  const renderInteractiveSlide = () => {
    if (isSonyDetails) {
      return renderSonySlide();
    }

    switch (activeSlide) {
      case 0: // Slide 1: Title
        return (
          <div className="h-full w-full bg-[#faf6ef] border-4 border-[#3a2f2d] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden select-none">
            {/* Top right squares decoration */}
            <div className="absolute top-4 right-4 grid grid-cols-4 gap-1 opacity-20">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="w-2.5 h-2.5 bg-[#4a3e3d] rounded-sm" />
              ))}
            </div>
            
            {/* Top badge */}
            <div className="self-center">
              <span className="bg-[#ff9f1c] text-white border-2 border-[#3a2f2d] font-extrabold px-3 py-1.5 rounded-lg shadow-[2px_2px_0_#3a2f2d] text-[10px] tracking-wider uppercase">
                INSERT COIN: GAME PROPOSAL 2026
              </span>
            </div>

            {/* Core Game Title Box */}
            <div className="my-auto flex flex-col items-center">
              <div className="bg-white border-4 border-[#3a2f2d] px-6 py-6 rounded-[24px] shadow-[4px_4px_0_#3a2f2d] text-center max-w-sm sm:max-w-md relative">
                <span className="absolute -top-3.5 left-4 bg-pink-100 text-pink-600 border-2 border-[#3a2f2d] text-[9px] px-2 py-0.5 rounded-full font-bold">
                  PROPOSAL DECK
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-500 tracking-tight font-display drop-shadow-[2px_2px_0_#3a2f2d] [text-shadow:2px_2px_0_#3a2f2d] leading-none mb-3">
                  Food Delivery Rush
                </h1>
                <div className="border hover:bg-amber-50/50 bg-[#faf6ef]/70 border-[#3a2f2d] px-3 py-1.5 rounded-xl inline-block mt-1">
                  <p className="text-xs sm:text-sm font-extrabold text-[#4a3e3d]">
                    &gt; 10조 게임 — 밀도 높은 배달 시뮬레이션
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Meta */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-[#e6decb]">
              <div className="flex gap-2">
                <div className="bg-white border-2 border-[#3a2f2d] px-3 py-1 rounded-xl shadow-[2px_2px_0_#3a2f2d] text-[10px]">
                  <span className="text-[#a19290] font-bold block uppercase tracking-wide text-[8px]">PLAYER</span>
                  <span className="text-[#4a3e3d] font-extrabold">TEAM 10 (김서연)</span>
                </div>
                <div className="bg-white border-2 border-[#3a2f2d] px-3 py-1 rounded-xl shadow-[2px_2px_0_#3a2f2d] text-[10px]">
                  <span className="text-[#a19290] font-bold block uppercase tracking-wide text-[8px]">TARGET STAGE</span>
                  <span className="text-[#4a3e3d] font-extrabold">PUBLISHERS & JURY</span>
                </div>
              </div>
              <div className="bg-amber-100 border-2 border-[#3a2f2d] px-2.5 py-1 rounded-xl text-[9.5px] font-extrabold text-[#4a3e3d] flex items-center gap-1 shadow-[2px_2px_0_#3a2f2d]">
                🎮 GENRE: SIMULATION
              </div>
            </div>
          </div>
        );

      case 1: // Slide 2: Table of Contents (목차)
        return (
          <div className="h-full w-full bg-[#faf6ef] border-4 border-[#3a2f2d] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#e6decb] pb-3">
              <span className="text-xs font-mono font-bold text-amber-600">PAGE • 02</span>
              <span className="text-xs font-mono font-bold text-[#a19290]">TEAM 10 PROPOSAL</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-auto">
              <div className="md:col-span-4 text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-amber-500 [text-shadow:1.5px_1.5px_0_#3a2f2d] tracking-tight leading-none">
                  목차
                </h2>
                <p className="text-[10px] font-mono font-extrabold text-[#a19290] mt-1 uppercase tracking-widest">
                  Table of Contents
                </p>
                {/* Visual grid dots */}
                <div className="hidden md:grid grid-cols-3 gap-1 opacity-20 w-12 mt-6">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 bg-[#4a3e3d] rounded-full" />
                  ))}
                </div>
              </div>

              <div className="md:col-span-8 space-y-1.5 max-h-[220px] overflow-y-auto pr-1">
                {[
                  { id: '01', text: '게임 개요' },
                  { id: '02', text: '스토리 및 세계관' },
                  { id: '03', text: '게임 시스템 및 UI' },
                  { id: '04', text: '캐릭터 및 오브젝트' },
                  { id: '05', text: '배경 스타일 및 사운드' },
                  { id: '06', text: '타겟 유저 및 기대 효과' },
                  { id: '07', text: '차별점 및 마무리' },
                ].map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between bg-white border-2 border-[#3a2f2d] py-1.5 px-3.5 rounded-xl shadow-[1.5px_1.5px_0_#3a2f2d] text-xs font-bold text-[#4a3e3d] group hover:-translate-y-0.5 transition-transform"
                  >
                    <div className="flex items-center gap-2">
                      <span className="bg-[#3a2f2d] text-white text-[9px] font-mono px-1.5 py-0.5 rounded">
                        {item.id}
                      </span>
                      <span>{item.text}</span>
                    </div>
                    <span className="text-amber-500 font-mono text-[9px] group-hover:translate-x-0.5 transition-transform">▶</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-right border-t border-[#e6decb] pt-2 text-[10px] text-[#a19290] font-bold">
              KIM SEO-YEON • 2
            </div>
          </div>
        );

      case 2: // Slide 3: 게임 개요 (Game Overview)
        return (
          <div className="h-full w-full bg-[#faf6ef] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#e6decb] pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                SECTION 01
              </span>
              <span className="text-xs font-bold text-amber-500">게임 개요 🛵</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch my-auto">
              {/* Concept Quote Box */}
              <div className="sm:col-span-5 bg-white border-2 border-[#3a2f2d] p-4 rounded-2xl shadow-[2px_2px_0_#3a2f2d] flex flex-col justify-center text-center relative overflow-hidden">
                <div className="absolute top-1 left-2 text-[20px] font-serif text-[#3a2f2d]/10 font-bold select-none">“</div>
                <p className="text-[11.5px] font-bold text-[#4a3e3d] leading-relaxed relative z-10">
                  간단한 조작과 밀도 높은 플레이 타임을 통해 배달 라이더의 세계를 체험하는 캐주얼 시뮬레이션
                </p>
                <div className="absolute bottom-1 right-2 text-[20px] font-serif text-[#3a2f2d]/10 font-bold select-none">”</div>
              </div>

              {/* Attributes Grid */}
              <div className="sm:col-span-7 grid grid-cols-2 gap-2">
                {[
                  { label: 'GAME TITLE', val: 'Food Delivery Rush', icon: BookOpen, color: 'bg-amber-100 text-amber-700' },
                  { label: 'GENRE', val: '싱글 플레이 시뮬레이션', icon: Gamepad2, color: 'bg-sky-100 text-sky-700' },
                  { label: 'PLATFORM', val: '모바일, PC(웹 빌드)', icon: Layers, color: 'bg-emerald-100 text-emerald-700' },
                  { label: 'VISUAL STYLE', val: '3D Flat / Minimalist', icon: Sparkles, color: 'bg-purple-100 text-purple-700' },
                  { label: 'PLAY TIME', val: '3~5분 (소규모 캐주얼)', icon: Clock, color: 'bg-pink-100 text-pink-700' },
                  { label: 'TARGET USER', val: '전체 연령 대상', icon: Users, color: 'bg-indigo-100 text-indigo-700' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="bg-white border-2 border-[#3a2f2d] p-2 rounded-xl shadow-[1.5px_1.5px_0_#3a2f2d]">
                      <span className="text-[8px] font-mono text-[#a19290] font-extrabold block uppercase tracking-wide">{item.label}</span>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className={`p-1 rounded-md ${item.color} border border-[#3a2f2d]/10`}>
                          <Icon className="w-3 h-3" />
                        </div>
                        <span className="text-[10px] font-extrabold text-[#4a3e3d] truncate">{item.val}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#e6decb] pt-1.5 text-[10px] text-[#a19290] font-bold">
              <span>FOOD DELIVERY RUSH</span>
              <span>3</span>
            </div>
          </div>
        );

      case 3: // Slide 4: 참고한 게임 (References)
        return (
          <div className="h-full w-full bg-[#ffcd25] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/20 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded shadow-[1px_1px_0_rgba(0,0,0,0.15)]">
                STAGE 04
              </span>
              <span className="text-xs font-bold text-[#3a2f2d]">참고한 게임 🎮</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-auto">
              {[
                {
                  title: '무한의 계단',
                  feats: ['단순한 조작감', '반복성을 통한 포인트 획득'],
                  label: 'INFINITY CONTROLS 🪜',
                  color: 'bg-amber-50',
                },
                {
                  title: '길건너 친구들',
                  feats: ['아기자기한 도트 디자인', '장애물 회피 시스템 참고'],
                  label: 'VOXEL STYLE & ROADS 🐸',
                  color: 'bg-emerald-50',
                },
                {
                  title: 'Delivery Guy',
                  feats: ['배달원 직업적 테마', '스쿠터 주행 모티프'],
                  label: 'WORK DELIVERY SYSTEM 🛵',
                  color: 'bg-sky-50',
                },
              ].map((card, idx) => (
                <div 
                  key={idx} 
                  className={`${card.color} border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[3px_3px_0_#3a2f2d] flex flex-col justify-between`}
                >
                  <div>
                    <span className="text-[8px] font-mono font-extrabold text-amber-700 uppercase tracking-widest block mb-1">
                      {card.label}
                    </span>
                    <h3 className="text-xs sm:text-sm font-extrabold text-[#3a2f2d] mb-2 pb-1 border-b border-[#3a2f2d]/10">
                      {card.title}
                    </h3>
                    <ul className="space-y-1">
                      {card.feats.map((feat, fIdx) => (
                        <li key={fIdx} className="text-[9.5px] font-bold text-[#5a4846] flex items-start gap-1">
                          <span className="text-amber-500">■</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/20 pt-1.5 text-[10px] text-[#3a2f2d]/60 font-bold">
              <span>REFERENCE RESEARCH</span>
              <span>4</span>
            </div>
          </div>
        );

      case 4: // Slide 5: 스토리 및 세계관 (Story & World)
        return (
          <div className="h-full w-full bg-[#ffcd25] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/20 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded shadow-[1px_1px_0_rgba(0,0,0,0.15)]">
                STAGE 05: WORLD VIEW
              </span>
              <span className="text-xs font-bold text-[#3a2f2d]">스토리 및 세계관 🌍</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto">
              {/* Pillar 1 */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3.5 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d]">
                <div className="flex items-center gap-1.5 font-extrabold text-[11px] text-[#3a2f2d] border-b border-[#3a2f2d]/10 pb-1.5 mb-2">
                  <span className="p-1 rounded-lg bg-pink-100 border border-[#3a2f2d]/10 text-pink-600">
                    💳
                  </span>
                  <span>배달 포인트가 곧 스펙이 되는 시대</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 select-none shrink-0" />
                    <p className="text-[10px] font-bold text-[#5c4a49] leading-relaxed">
                      주인공은 내 집 마련과 꿈의 직장 취업을 위해 오늘도 무거운 헬멧을 고쳐 씁니다.
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1 select-none shrink-0" />
                    <p className="text-[10px] font-bold text-[#5c4a49] leading-relaxed">
                      하루를 살아가기 위해 시작하는 배달 속에서 도시 곳곳에 숨겨진 수많은 사연을 마주합니다.
                    </p>
                  </div>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="bg-[#d2f4ff] border-2 border-[#3a2f2d] p-3.5 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d]">
                <div className="flex items-center gap-1.5 font-extrabold text-[11px] text-[#3a2f2d] border-b border-[#3a2f2d]/10 pb-1.5 mb-2">
                  <span className="p-1 rounded-lg bg-sky-100 border border-[#3a2f2d]/10 text-sky-600">
                    🛵
                  </span>
                  <span>도로 위의 돌발 상황 극복</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1 select-none shrink-0" />
                    <p className="text-[10px] font-bold text-[#3b4c52] leading-relaxed">
                      변화하는 도로 위 위험 요소를 피해 완벽한 타이밍에 배달을 완수해야 합니다.
                    </p>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1 select-none shrink-0" />
                    <p className="text-[10px] font-bold text-[#3b4c52] leading-relaxed">
                      효율적인 동선을 계획하고 '포인트'를 성공적으로 쌓는 것이 최종 목표입니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/20 pt-1.5 text-[10px] text-[#3a2f2d]/60 font-bold">
              <span>WORLD & LORE</span>
              <span>5</span>
            </div>
          </div>
        );

      case 5: // Slide 6: 게임 시스템 (Game System)
        return (
          <div className="h-full w-full bg-[#ffcd25] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/20 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                SYSTEM MECHANICS
              </span>
              <span className="text-xs font-bold text-[#3a2f2d]">게임 시스템 🕹️</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto">
              {/* Controls Column */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d]">
                <h3 className="text-[11px] font-extrabold text-[#3a2f2d] border-b border-[#3a2f2d]/10 pb-1 mb-2.5 uppercase tracking-wide">
                  ■ 기본 조작법
                </h3>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {/* WASD Layout Mini Component */}
                    <div className="flex flex-col gap-0.5 items-center bg-[#faf6ef] p-1 rounded-lg border border-[#3a2f2d]/10 w-fit">
                      <div className="w-5 h-5 bg-white text-[9px] border border-[#3a2f2d] flex items-center justify-center font-bold rounded shadow-sm">W</div>
                      <div className="flex gap-0.5">
                        <div className="w-5 h-5 bg-white text-[9px] border border-[#3a2f2d] flex items-center justify-center font-bold rounded shadow-sm">A</div>
                        <div className="w-5 h-5 bg-white text-[9px] border border-[#3a2f2d] flex items-center justify-center font-bold rounded shadow-sm">S</div>
                        <div className="w-5 h-5 bg-white text-[9px] border border-[#3a2f2d] flex items-center justify-center font-bold rounded shadow-sm">D</div>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold text-[#3a2f2d]">앞뒤, 좌우 회전</p>
                      <p className="text-[8.5px] text-[#71605e] font-bold">키보드 WASD 기반 조작</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-2 border-t border-dashed border-[#e6decb] pl-1">
                    <div className="bg-white border border-[#3a2f2d] p-1.5 px-2 text-[8px] font-bold rounded-lg shadow-sm">
                      MOUSE RIGHT
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold text-[#3a2f2d]">화면 자유 전환</p>
                      <p className="text-[8.5px] text-[#71605e] font-bold">마우스 우클릭 시 시점 조절 가능</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Point System Column */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] flex flex-col justify-between">
                <div>
                  <h3 className="text-[11px] font-extrabold text-[#3a2f2d] border-b border-[#3a2f2d]/10 pb-1 mb-2.5 uppercase tracking-wide">
                    ■ 포인트 중심 시스템
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="p-1 bg-amber-50 rounded text-xs select-none">👥</span>
                      <div>
                        <p className="text-[10px] font-extrabold text-[#3a2f2d]">주문 처리의 효율성</p>
                        <p className="text-[8.5px] text-[#71605e] font-bold leading-normal">신속한 주문 배달을 통해 더 높은 포인트를 획득합니다.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-2 border-t border-dashed border-[#e6decb]">
                      <span className="p-1 bg-pink-50 rounded text-xs select-none">⏱️</span>
                      <div>
                        <p className="text-[10px] font-extrabold text-[#3a2f2d]">타임 어택 (3~5분)</p>
                        <p className="text-[8.5px] text-[#71605e] font-bold leading-normal">제한 시간 내 최고 기록의 누적 포인트를 달성하는 모드.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/20 pt-1.5 text-[10px] text-[#3a2f2d]/60 font-bold">
              <span>SYSTEM MECHANISM</span>
              <span>6</span>
            </div>
          </div>
        );

      case 6: // Slide 7: 게임 UI 및 진행 과정 1/2
        return (
          <div className="h-full w-full bg-[#ffcd25] border-4 border-[#3a2f2d] rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/20 pb-1.5">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                SYSTEM FLOW (1/2)
              </span>
              <span className="text-xs font-bold text-[#332211]">게임 UI 및 진행 과정 🎨</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto">
              {/* Lobby Page Mock */}
              <div className="bg-white border-2 border-[#3a2f2d] p-2.5 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] flex flex-col justify-between h-[180px]">
                <div className="h-[100px] border border-[#3a2f2d]/10 bg-[#faf6ef] rounded-xl flex flex-col items-center justify-center p-2 text-center text-[10px] font-mono leading-tight scale-95 relative overflow-hidden">
                  <div className="text-[8px] text-amber-500 font-extrabold tracking-widest [text-shadow:0.5px_0.5px_0_#3a2f2d]">FOOD DELIVERY RUSH</div>
                  <div className="mt-1 flex items-center justify-center border-2 border-[#3a2f2d] py-0.5 px-3 bg-yellow-400 font-bold text-[7px] text-[#4a3e3d] shadow-[1px_1px_0_#3a2f2d]">
                    START
                  </div>
                  <div className="absolute top-1 right-2 text-[6px] opacity-40">⚙️ CONFIG</div>
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#3a2f2d] mb-0.5">메인 로비 (Main Lobby)</h4>
                  <p className="text-[8.5px] text-[#71605e] font-bold">
                    중앙 집중형 스타트 버튼으로 직관적인 진입 및 플레이어 접근성을 유도합니다.
                  </p>
                </div>
              </div>

              {/* Instructions Mock */}
              <div className="bg-white border-2 border-[#3a2f2d] p-2.5 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] flex flex-col justify-between h-[180px]">
                <div className="h-[100px] border border-[#3a2f2d]/10 bg-[#fbfbfb] rounded-xl flex flex-col justify-center p-2 text-left text-[7.5px] leading-tight scale-95 font-bold relative">
                  <div className="text-[8px] border-b border-[#3a2f2d]/10 pb-0.5 text-[#3a2f2d] text-center mb-1">⭐ 게임 설명 (RULES)</div>
                  <div className="space-y-1">
                    <p className="flex items-center gap-1"><span className="text-pink-500">✔</span> WASD로 방향 및 위치 조작 가능</p>
                    <p className="flex items-center gap-1"><span className="text-pink-500">✔</span> 귀여운 고양이 및 강아지는 조심!</p>
                    <p className="flex items-center gap-1"><span className="text-pink-500">✔</span> 마이너스 진상 손님은 탈락 페널티</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#3a2f2d] mb-0.5">게임 설명 (Explain)</h4>
                  <p className="text-[8.5px] text-[#71605e] font-bold">
                    핵심 피해 요소와 손님 유형, 게임 작동 방식을 간결화된 레이아웃으로 제시합니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/20 pt-1 text-[10px] text-[#3a2f2d]/60 font-bold">
              <span>DESIGN SPEC & WIREFRAME</span>
              <span>7</span>
            </div>
          </div>
        );

      case 7: // Slide 8: 게임 UI 및 진행 과정 2/2
        return (
          <div className="h-full w-full bg-[#ffcd25] border-4 border-[#3a2f2d] rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/20 pb-1.5">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                GAMEPLAY INTERFACE
              </span>
              <span className="text-xs font-bold text-[#332211]">게임 UI 및 진행 과정 (2) ⚙️</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto">
              {/* Options Config */}
              <div className="bg-white border-2 border-[#3a2f2d] p-2.5 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] flex flex-col justify-between h-[180px]">
                <div className="h-[100px] border border-[#3a2f2d]/10 bg-[#faf6ef] rounded-xl flex flex-col justify-center p-2 text-center text-[7.5px] scale-95 font-bold relative">
                  <div className="text-[8.5px] text-[#3a2f2d] mb-2 border-b border-[#3a2f2d]/10 pb-1">⚙️ 환경 설정 (OPTIONS)</div>
                  <div className="space-y-1.5 w-full px-2">
                    <div className="flex items-center gap-1.5"><span className="text-[#a19290]">오디오</span> <div className="h-1 flex-1 bg-pink-100 rounded"><div className="h-full w-2/3 bg-pink-500 rounded" /></div></div>
                    <div className="flex items-center gap-1.5"><span className="text-[#a19290]">조작감</span> <div className="h-1 flex-1 bg-amber-100 rounded"><div className="h-full w-4/5 bg-amber-500 rounded" /></div></div>
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#3a2f2d] mb-0.5">환경 설정 (Option Menu)</h4>
                  <p className="text-[8.5px] text-[#71605e] font-bold">
                    사운드 크기 및 조작 마우스 입력 감도를 개별적으로 캘리브레이션할 수 있습니다.
                  </p>
                </div>
              </div>

              {/* Gameplay HUD */}
              <div className="bg-white border-2 border-[#3a2f2d] p-2.5 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] flex flex-col justify-between h-[180px]">
                <div className="h-[100px] border border-[#3a2f2d]/10 bg-[#e7ebee] rounded-xl flex flex-col justify-between p-1 scale-95 font-bold relative text-[7px]">
                  <div className="flex justify-between items-center w-full px-1">
                    <span className="bg-red-500 text-white p-0.5 px-1.5 border border-[#3a2f2d] rounded font-mono">01:59</span>
                    <span className="bg-amber-400 text-[#3a2f2d] p-0.5 px-1.5 border border-[#3a2f2d] rounded text-[6px]">POINT : 8</span>
                  </div>
                  <div className="text-center text-[8px] text-[#a19290] my-auto">
                    🛵 3D ROAD SIMULATOR VIEWER
                  </div>
                  <div className="self-end px-1 pb-0.5 leading-none bg-yellow-405 text-amber-900 border border-[#3a2f2d] rounded">
                    EXIT
                  </div>
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-[#3a2f2d] mb-0.5">인게임 화면 (Game Play)</h4>
                  <p className="text-[8.5px] text-[#71605e] font-bold">
                    실시간 잔여 대기 시간 타이머 및 누적 포인트 현황 인터페이스 배치로 핵심 HUD을 구현합니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/20 pt-1 text-[10px] text-[#3a2f2d]/60 font-bold">
              <span>INTERFACE SET & FLOW</span>
              <span>8</span>
            </div>
          </div>
        );

      case 8: // Slide 9: 주요 캐릭터 소개 (Characters)
        return (
          <div className="h-full w-full bg-[#fdf9d3] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/15 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                CHARACTER PROFILE
              </span>
              <span className="text-xs font-bold text-amber-600">주요 캐릭터 소개 👨‍🚀</span>
            </div>

            <div className="grid grid-cols-2 gap-4 my-auto">
              {/* Delivery Boy Card */}
              <div className="bg-[#e4f3ff] border-2 border-[#1c5fbb] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#1c5fbb] flex gap-2 relative">
                <span className="absolute top-1.5 right-2 bg-blue-500 text-white font-mono text-[7px] px-1 py-0.2 rounded">PROTAGONIST</span>
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-lg bg-blue-100 border border-blue-500 flex items-center justify-center text-sm">🛵</div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#1c5fbb]">배달수</h4>
                    </div>
                    <div className="mt-2.5 space-y-1.5">
                      <div className="text-[9.5px]">
                        <span className="text-[#a19290] font-extrabold block">성격</span>
                        <span className="text-[#1c5fbb] font-bold">무던하고 소심하지만 성실함</span>
                      </div>
                      <div className="text-[9.5px]">
                        <span className="text-[#a19290] font-extrabold block">특징</span>
                        <span className="text-[#332211] font-bold">파란 유니폼을 입은 귀여운 캐릭터</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Boss Card */}
              <div className="bg-[#ffe8e4] border-2 border-[#dc4a38] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#dc4a38] flex gap-2 relative">
                <span className="absolute top-1.5 right-2 bg-red-500 text-white font-mono text-[7px] px-1 py-0.2 rounded">NPC</span>
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-lg bg-red-100 border border-red-500 flex items-center justify-center text-sm">🏪</div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#dc4a38]">점장</h4>
                    </div>
                    <div className="mt-2.5 space-y-1.5">
                      <div className="text-[9.5px]">
                        <span className="text-[#a19290] font-extrabold block">성격</span>
                        <span className="text-[#dc4a38] font-bold">엄격하고 진지하지만 유머러스함</span>
                      </div>
                      <div className="text-[9.5px]">
                        <span className="text-[#a19290] font-extrabold block">특징</span>
                        <span className="text-[#332211] font-bold">인기있는 아디다스 큐브 모형 디자인</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/15 pt-1.5 text-[10px] text-[#a19290] font-bold">
              <span>DELIVERY RUSH PROFILE</span>
              <span>9</span>
            </div>
          </div>
        );

      case 9: // Slide 10: NPC 및 방해 요소 (NPC & Obstacles)
        return (
          <div className="h-full w-full bg-[#faf6ef] border-4 border-[#3a2f2d] rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#e6decb] pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                LEVEL 02: INTERACTIONS
              </span>
              <span className="text-xs font-bold text-[#4a3e3d]">NPC 및 방해 요소 🐕</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
              {/* Three Customer Types */}
              <div className="bg-white border border-[#3a2f2d] p-2.5 rounded-xl shadow-[1.5px_1.5px_0_#3a2f2d]">
                <div className="flex items-center gap-1.5 border-b border-[#3a2f2d]/10 pb-1 mb-1.5">
                  <span className="text-xs">👥</span>
                  <p className="text-[9.5px] font-extrabold text-[#3a2f2d]">3가지 손님 유형</p>
                </div>
                <div className="space-y-1 text-[8.5px] font-bold text-[#6a5e5d] leading-none">
                  <p className="flex justify-between"><span>• 일반:</span> <span className="text-[#3a2f2d] font-extrabold">기본 포인트 +3</span></p>
                  <p className="flex justify-between"><span>• 친절:</span> <span className="text-emerald-600 font-extrabold">보너스 +5~7</span></p>
                  <p className="flex justify-between"><span>• 진상:</span> <span className="text-pink-600 font-extrabold">-4 (마이너스 아웃)</span></p>
                </div>
              </div>

              {/* Obstacle 1: Animals */}
              <div className="bg-white border border-[#3a2f2d] p-2.5 rounded-xl shadow-[1.5px_1.5px_0_#3a2f2d]">
                <div className="flex items-center gap-1.5 border-b border-[#3a2f2d]/10 pb-1 mb-1.5">
                  <span className="text-xs">🐾</span>
                  <p className="text-[9.5px] font-extrabold text-[#3a2f2d]">장애물 1: 동물</p>
                </div>
                <div className="space-y-1 text-[8.5px] font-bold leading-normal text-[#5c4a49]">
                  <p>도로 위를 돌아다니는 귀여운 강아지와 아기 고양이 🐶🐈</p>
                  <p className="text-red-500 font-extrabold mt-1">※ 부딪히면 초기화복귀</p>
                </div>
              </div>

              {/* Obstacle 2: Grass */}
              <div className="bg-white border border-[#3a2f2d] p-2.5 rounded-xl shadow-[1.5px_1.5px_0_#3a2f2d]">
                <div className="flex items-center gap-1.5 border-b border-[#3a2f2d]/10 pb-1 mb-1.5">
                  <span className="text-xs">🌿</span>
                  <p className="text-[9.5px] font-extrabold text-[#3a2f2d]">장애물 2: 잔디</p>
                </div>
                <div className="space-y-1 text-[8px] sm:text-[8.5px] font-bold leading-normal text-[#5c4a49]">
                  <p>이동 속도를 지체시키는 딜레이 장애 영역 지형.</p>
                  <div className="bg-emerald-50 text-[7px] text-emerald-800 p-1 border border-emerald-250 rounded mt-1 font-sans">
                    ★ TIP: 잔디 지름길 회피루트 권장!
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#e6decb] pt-1.5 text-[10px] text-[#a19290] font-bold">
              <span>GAMEPLAY OBSTACLES</span>
              <span>10</span>
            </div>
          </div>
        );

      case 10: // Slide 11: 배경 스타일 및 사운드 (Environment & Sound)
        return (
          <div className="h-full w-full bg-[#fdf9d3] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/15 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                ENVIRONMENT & SOUND
              </span>
              <span className="text-xs font-bold text-amber-600">배경 스타일 및 사운드 🎨</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 my-auto items-center">
              <div className="sm:col-span-7 space-y-2.5">
                <div className="bg-white border border-[#3a2f2d] p-2 rounded-xl shadow-sm text-left">
                  <p className="text-[10px] font-extrabold text-amber-600">🌆 픽셀 시티 (Pixel City)</p>
                  <p className="text-[9px] font-bold text-[#5c4a49] leading-relaxed mt-0.5">
                    네모난 블록으로 이루어진 따뜻한 분위기의 3D 복셀 라이브 세상 구조.
                  </p>
                </div>
                <div className="bg-white border border-[#3a2f2d] p-2 rounded-xl shadow-sm text-left">
                  <p className="text-[10px] font-extrabold text-emerald-600">🎨 따뜻한 파스텔 색조</p>
                  <p className="text-[9px] font-bold text-[#5c4a49] leading-relaxed mt-0.5">
                    기형적인 회색빛 콘크리트 대신 포근한 파스텔 톤 가로벽돌과 아기자기한 골목길 배치.
                  </p>
                </div>
                <div className="bg-white border border-[#3a2f2d] p-2 rounded-xl shadow-sm text-left">
                  <p className="text-[10px] font-extrabold text-[#3a2f2d]">🎶 사운드 가이드 라인</p>
                  <p className="text-[9px] font-bold text-[#5c4a49] leading-relaxed mt-0.5">
                    레트로 무드 몰입감을 배가시키는 8비트 풍 픽셀 BGM BGM과 타격감 좋은 이펙트 음향 구성.
                  </p>
                </div>
              </div>

              <div className="sm:col-span-5 bg-white border-2 border-[#3a2f2d] p-2.5 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] text-center h-[130px] flex flex-col justify-center relative">
                <div className="absolute top-1 left-2 font-mono text-[6px] text-[#a19290]">CONCEPT VISUAL</div>
                <div className="text-3xl animate-bounce">🏙️</div>
                <p className="text-[9px] font-extrabold text-[#3a2f2d] mt-1.5">PIXEL CITY MOCK</p>
                <p className="text-[7.5px] text-[#a19290] font-bold leading-none mt-0.5">COLOR MIX PALETTE</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/15 pt-1.5 text-[10px] text-[#a19290] font-bold">
              <span>VISUAL BRANDING</span>
              <span>11</span>
            </div>
          </div>
        );

      case 11: // Slide 12: 주요 소비층 / 타겟 유저 (Target Audience)
        return (
          <div className="h-full w-full bg-[#fdf9d3] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/15 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                TARGET AUDIENCE
              </span>
              <span className="text-xs font-bold text-amber-600">주요 소비층 (타겟 유저) 🎯</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
              {/* Primary Target */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2px_2px_0_#3a2f2d] flex flex-col justify-between h-[155px]">
                <div>
                  <h4 className="text-[10px] font-extrabold text-amber-600 border-b border-[#3a2f2d]/10 pb-1 mb-1.5">
                    ★ 핵심 타깃 (10대~20대)
                  </h4>
                  <p className="text-[8.5px] font-bold text-[#5c4a49] leading-relaxed">
                    키보드 WASD 기반 단조로운 조작법에 길들여진 친숙한 PC 플랫폼 활용 게이머 군.
                  </p>
                </div>
                <span className="text-[7.5px] text-[#a19290] font-mono font-extrabold">CORE STAGE READINESS</span>
              </div>

              {/* Secondary Target */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2px_2px_0_#3a2f2d] flex flex-col justify-between h-[155px]">
                <div>
                  <h4 className="text-[10px] font-extrabold text-emerald-600 border-b border-[#3a2f2d]/10 pb-1 mb-1.5">
                    ★ 서브 타깃 (20대~30대)
                  </h4>
                  <p className="text-[8.5px] font-bold text-[#5c4a49] leading-relaxed">
                    짧고 경쾌한 러닝타임을 즐기며 동선 지름길 구성과 자원 통제 재미를 추구하는 일상 수집 유저 군.
                  </p>
                </div>
                <span className="text-[7.5px] text-[#a19290] font-mono font-extrabold">STRATEGIC CASUAL LOVER</span>
              </div>

              {/* Share Culture */}
              <div className="bg-[#fff1f5] border-2 border-pink-400 p-3 rounded-2xl shadow-[2px_2px_0_pink-400] flex flex-col justify-between h-[155px]">
                <div>
                  <h4 className="text-[10px] font-extrabold text-pink-600 border-b border-pink-200 pb-1 mb-1.5">
                    ♥ SNS 공유 문화 연계
                  </h4>
                  <p className="text-[8.5px] font-bold text-pink-700 leading-relaxed">
                    자체 커스텀 스킨을 활용해 최고 신기록 점수를 미디어 매체에 다채롭게 자랑하는 마케팅 연계 시너지.
                  </p>
                </div>
                <div className="flex gap-1 text-[7px] font-mono text-pink-500">
                  <span>#Pixel</span>
                  <span>#RUSH</span>
                  <span>#Custom</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/15 pt-1.5 text-[10px] text-[#a19290] font-bold">
              <span>MARKET SEGMENTATION</span>
              <span>12</span>
            </div>
          </div>
        );

      case 12: // Slide 13: 기대 효과 및 확장 가능성 (Implications & Expansion)
        return (
          <div className="h-full w-full bg-[#fdf9d3] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/15 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                STAGE 13: EXTENSION VISION
              </span>
              <span className="text-xs font-bold text-amber-600">기대 효과 및 확장 가능성 📈</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
              {/* Box 1 */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] h-[155px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 border-b border-[#3a2f2d]/10 pb-1.5 mb-2 text-[#3a2f2d]">
                    <span className="text-[10.5px] p-0.5 bg-amber-50 rounded">🍔</span>
                    <h4 className="text-[9.5px] font-extrabold">F&B 오프라인 제휴</h4>
                  </div>
                  <p className="text-[8.5px] font-bold text-[#5c4a49] leading-relaxed">
                    대표 배달 대행 브랜드와의 콜라보 팝업스토어 제휴 및 인게임 스킨 런칭 이벤트 유치.
                  </p>
                </div>
                <span className="text-[7.5px] text-[#a19290] font-mono font-extrabold">BRAND INTEGRATION</span>
              </div>

              {/* Box 2 */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] h-[155px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 border-b border-[#3a2f2d]/10 pb-1.5 mb-2 text-[#3a2f2d]">
                    <span className="text-[10.5px] p-0.5 bg-blue-50 rounded">🧸</span>
                    <h4 className="text-[9.5px] font-extrabold">캐릭터 굿즈 사업</h4>
                  </div>
                  <p className="text-[8.5px] font-bold text-[#5c4a49] leading-relaxed">
                    아기자기한 큐브 형태 로고 캐릭터 및 실물 피규어 키링 제작, 오프라인 굿즈 가치 창조.
                  </p>
                </div>
                <span className="text-[7.5px] text-[#a19290] font-mono font-extrabold">MERCHANDISE EMPIRE</span>
              </div>

              {/* Box 3 */}
              <div className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] h-[155px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 border-b border-[#3a2f2d]/10 pb-1.5 mb-2 text-[#3a2f2d]">
                    <span className="text-[10.5px] p-0.5 bg-emerald-50 rounded">♥</span>
                    <h4 className="text-[9.5px] font-extrabold">사회적 가치 및 기획</h4>
                  </div>
                  <p className="text-[8.5px] font-bold text-[#5c4a49] leading-relaxed">
                    실제 플랫폼 노동 환경의 애환과 청년층의 따뜻한 생명력을 위안하는 메시지 전달.
                  </p>
                </div>
                <span className="text-[7.5px] text-[#a19290] font-mono font-extrabold">SOCIAL AWARENESS</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/15 pt-1.5 text-[10px] text-[#a19290] font-bold">
              <span>BUSINESS EXPANSION</span>
              <span>13</span>
            </div>
          </div>
        );

      case 13: // Slide 14: 차별화 포인트 (Competitive Edge)
        return (
          <div className="h-full w-full bg-[#fdf9d3] border-4 border-[#3a2f2d] rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden select-none">
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#3a2f2d]/15 pb-2">
              <span className="bg-[#3a2f2d] text-white text-[8px] font-mono font-extrabold px-1.5 py-0.5 uppercase rounded">
                COMPETITIVE EDGE
              </span>
              <span className="text-xs font-bold text-amber-600">차별화 포인트 🏆</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
              {[
                {
                  title: '컬러픽셀 3D 복셀',
                  desc: '투박한 2D 평면 아케이드를 뛰어넘어 감성적 저사양 로우폴리 3D 복셀 그래픽 스타일을 개성있게 관조합니다.',
                  icon: Sparkles,
                  iconStyle: 'bg-amber-100 text-amber-700'
                },
                {
                  title: '포인트 중심 밀도',
                  desc: '단순한 일방 목적지 배웅을 너머 유형별 손님 리스크 및 페널티 계산, 시간 분배 등 동서적 기믹 설계를 관철합니다.',
                  icon: Compass,
                  iconStyle: 'bg-sky-100 text-sky-700'
                },
                {
                  title: '사회 노동의 재해석',
                  desc: '단지 말초적 놀이오락을 넘어 게임 속 기믹을 활용해 라이더들의 땀과 일상을 유쾌하면서도 깊이있게 이해할 기회를 제공합니다.',
                  icon: Target,
                  iconStyle: 'bg-emerald-100 text-emerald-700'
                },
              ].map((pill, idx) => {
                const Icon = pill.icon;
                return (
                  <div key={idx} className="bg-white border-2 border-[#3a2f2d] p-3 rounded-2xl shadow-[2.5px_2.5px_0_#3a2f2d] flex flex-col justify-between h-[155px]">
                    <div>
                      <div className="flex items-center gap-1.5 border-b border-[#3a2f2d]/10 pb-1.5 mb-1.5">
                        <div className={`p-1 rounded-lg ${pill.iconStyle} border border-[#3a2f2d]/10`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <h4 className="text-[10px] font-extrabold text-[#3a2f2d]">{pill.title}</h4>
                      </div>
                      <p className="text-[8.5px] font-semibold tracking-tight text-[#71605e] leading-relaxed">
                        {pill.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[#3a2f2d]/15 pt-1.5 text-[10px] text-[#a19290] font-bold">
              <span>COMPETITIVE STRATEGY</span>
              <span>14</span>
            </div>
          </div>
        );

      case 14: // Slide 15: Q&A (마무리)
        return (
          <div className="h-full w-full bg-[#faf6ef] border-4 border-[#3a2f2d] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden select-none">
            {/* Background elements decoration */}
            <div className="absolute top-4 left-4 w-12 h-12 border-2 border-dashed border-[#e6decb] rounded-full animate-spin-slow opacity-30" />
            <div className="absolute bottom-6 right-6 w-16 h-16 bg-amber-205/10 rounded-full blur-sm opacity-20" />
            
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#e6decb] pb-3">
              <span className="text-xs font-mono font-bold text-[#a19290] tracking-wide">PRESENTATION COMPLETED</span>
              <span className="text-xs font-mono font-bold text-amber-500">THANK YOU !</span>
            </div>

            <div className="my-auto text-center space-y-4">
              <span className="bg-[#3a2f2d] text-white border-2 border-[#3a2f2d] font-bold px-3 py-1 rounded-full text-[9px] shadow-[1.5px_1.5px_0_#3a2f2d] uppercase tracking-widest inline-block">
                PRESENTATION COMPLETED
              </span>
              
              <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-500 drop-shadow-[2px_2px_0_#3a2f2d] [text-shadow:2px_2px_0_#3a2f2d] leading-none">
                감사합니다
              </h1>
              
              <p className="text-sm font-extrabold text-[#4a3e3d] mx-auto max-w-sm">
                배달의 즐거움을 픽셀로 경험하다
              </p>

              {/* Central interactive bubble */}
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border-3 border-[#3a2f2d] hover:bg-[#faf6ef] text-[#3a2f2d] hover:text-amber-600 font-extrabold rounded-2xl text-xs transition-all shadow-[3.5px_3.5px_0_#3a2f2d] active:translate-y-0.5 active:shadow-[1.5px_1.5px_0_#3a2f2d]">
                <HelpCircle className="w-4 h-4 text-amber-500 animate-pulse" />
                <span>Q & A 및 건설적 토론</span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#e6decb] pt-3 text-[10px] text-[#a19290] font-bold">
              <span>COMMUNICATION SCREEN</span>
              <span>15</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div 
        className="relative w-full max-w-2xl bg-white border-4 border-[#f0e4dc] rounded-[32px] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 text-[#4a3e3d]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b-2 border-dashed border-[#fcf4ec]">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${fileType === 'docs' ? 'bg-blue-50 text-blue-500 border border-blue-100' : 'bg-amber-50 text-amber-500 border border-amber-100'}`}>
              <BookOpen className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#4a3e3d] line-clamp-1">{title}</h3>
              <p className="text-[10px] text-[#a19290] font-bold font-mono">{fileName}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {fileType === 'slides' && (
              <div className="flex bg-[#faf6f0] border border-[#f3e6dd] p-0.5 rounded-full mr-2">
                <button
                  onClick={() => setViewMode('reader')}
                  className={`px-3 py-1 text-[10px] font-extrabold rounded-full transition-all cursor-pointer ${
                    viewMode === 'reader'
                      ? 'bg-amber-400 text-[#3a2f2d] shadow-sm'
                      : 'text-[#8a7270] hover:text-amber-500'
                  }`}
                >
                  📖 프레젠테이션 보기
                </button>
                <button
                  onClick={() => setViewMode('info')}
                  className={`px-3 py-1 text-[10px] font-extrabold rounded-full transition-all cursor-pointer ${
                    viewMode === 'info'
                      ? 'bg-amber-400 text-[#3a2f2d] shadow-sm'
                      : 'text-[#8a7270] hover:text-amber-500'
                  }`}
                >
                  🧾 상세 정보
                </button>
              </div>
            )}
            
            <button 
              onClick={onClose}
              className="p-1.5 hover:bg-pink-50 text-pink-500 hover:text-pink-600 rounded-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-6 bg-[#faf6f0]/40 flex flex-col items-center justify-center min-h-[360px] border-b-2 border-dashed border-[#fcf4ec] relative">
          
          {/* Adorable success status notices */}
          {downloadSuccess && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#e2f0cb] border-2 border-[#b5ead7] text-[#3d5e3c] text-xs font-bold px-4 py-2 rounded-full shadow-md z-30 animate-bounce">
              🍰 다운로드 준비 완료! 즐겁게 감상하세요!
            </div>
          )}

          {copiedSuccess && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-pink-100 border-2 border-pink-300 text-pink-700 text-xs font-bold px-4 py-2 rounded-full shadow-md z-30 animate-bounce">
              🎀 공유 링크가 복사되었습니다! ≧◡≦
            </div>
          )}

          {viewMode === 'reader' && fileType === 'slides' ? (
            /* Interactive Slides Mode */
            <div className="w-full flex flex-col items-center gap-4">
              {/* Slide Screen Frame */}
              <div className="w-full aspect-[16/10] sm:aspect-[4/3] md:aspect-[16/10] relative max-w-2xl bg-slate-900 border-2 border-[#3a2f2d] rounded-2xl shadow-lg overflow-hidden">
                {renderInteractiveSlide()}
              </div>

              {/* Slider controls footer */}
              <div className="flex items-center justify-between w-full max-w-lg mt-1 px-2 select-none">
                <button
                  onClick={prevSlide}
                  className="flex items-center gap-1.5 p-1.5 px-3 bg-white border-2 border-[#f3e6dd] hover:border-pink-300 text-[#4a3e3d] text-xs font-extrabold rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
                >
                  <ChevronLeft className="w-4 h-4 text-pink-500" />
                  이전 장표
                </button>

                {/* Page dots indicator tracker */}
                <div className="flex items-center gap-1 text-[11px] font-extrabold text-[#4a3e3d] bg-white border border-[#f3e6dd] p-1 px-3.5 rounded-full shadow-inner font-sans">
                  <span className="text-amber-500">{activeSlide + 1}</span>
                  <span className="text-[#a19290]">/</span>
                  <span>{totalSlides}</span>
                </div>

                <button
                  onClick={nextSlide}
                  className="flex items-center gap-1.5 p-1.5 px-3 bg-white border-2 border-[#f3e6dd] hover:border-pink-300 text-[#4a3e3d] text-xs font-extrabold rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
                >
                  다음 장표
                  <ChevronRight className="w-4 h-4 text-pink-500" />
                </button>
              </div>

              {/* Small tip text */}
              <p className="text-[10px] text-[#a19290] font-bold text-center leading-none">
                💡 키보드 방향키 <span className="p-0.5 px-1 bg-white border border-gray-200 rounded">←</span> <span className="p-0.5 px-1 bg-white border border-gray-200 rounded">→</span>를 눌러 간편하게 넘길 수도 있어요!
              </p>
            </div>
          ) : (
            /* Standard File Details Cards */
            <div className="text-center max-w-sm my-auto py-6">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white border-2 border-[#f3e6dd] flex items-center justify-center mb-4 shadow-sm">
                <BookOpen className={`w-8 h-8 ${fileType === 'docs' ? 'text-blue-500 animate-pulse' : 'text-amber-500 animate-pulse'}`} />
              </div>
              <h4 className="text-base font-extrabold text-[#4a3e3d] mb-1">{title}</h4>
              <p className="text-xs text-[#a19290] font-bold mb-6">작성자: 디지털미디어 콘텐츠 전공 {author}</p>
              
              <div className="p-4 rounded-2xl bg-white border-2 border-[#f3e6dd] text-left mb-6 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#a19290] font-bold font-mono">형식:</span>
                  <span className="text-[#4a3e3d] font-extrabold">{fileType === 'docs' ? 'PDF 기획서 🧾' : '발표 가공물 (PDF/PPT) 📊'}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#a19290] font-bold font-mono">전공 가치:</span>
                  <span className="text-[#4a3e3d] font-extrabold">디지털 미디어 콘텐츠 기획</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#a19290] font-bold font-mono">검증 가이드:</span>
                  <span className="text-pink-600 font-extrabold">사용자 경험(UX) 중심 설계 완료</span>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                <button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink-400 to-pink-500 text-white font-bold rounded-2xl text-xs transition-all shadow-md active:scale-95 hover:shadow-lg shadow-pink-200 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  보조파일 다운로드
                </button>
                <button 
                  onClick={handleShare}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-[#f3e6dd] hover:border-pink-300 text-[#4a3e3d] font-bold rounded-2xl text-xs transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-pink-500" />
                  링크 복사하기
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-white flex items-center justify-between px-6">
          <span className="text-[11px] text-[#a19290] font-bold flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" />
            보안 검증이 완료된 안심 산출물입니다.
          </span>
          <span className="text-[11px] text-amber-700 font-mono font-bold font-sans">PORTFOLIO 2026</span>
        </div>
      </div>
    </div>
  );
}
