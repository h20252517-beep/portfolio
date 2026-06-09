import React from 'react';
import { Volume2, VolumeX, ArrowLeftRight, Landmark, Radio, Heart } from 'lucide-react';

export default function BinaryOppositionGraph() {
  const oppositions = [
    {
      signA: '소음 (Noise)',
      signB: '침묵 (Silence)',
      concept: '청각적 자극 상태',
      iconA: <Volume2 className="w-4 h-4 text-rose-500" />,
      iconB: <VolumeX className="w-4 h-4 text-emerald-500" />,
    },
    {
      signA: '외부 세계 (External World)',
      signB: '내적 자아 (Internal Self)',
      concept: '공간의 경계성',
      iconA: <Landmark className="w-4 h-4 text-amber-500" />,
      iconB: <Heart className="w-4 h-4 text-pink-500" />,
    },
    {
      signA: '혼돈 & 방해 (Chaos)',
      signB: '몰입 & 해방 (Pure Concentration)',
      concept: '심리적 주안점',
      iconA: <Radio className="w-4 h-4 text-orange-500" />,
      iconB: <VolumeX className="w-4 h-4 text-[#714fcf]" />,
    },
  ];

  return (
    <div className="w-full bg-white border-2 border-[#f3e6dd] rounded-2xl p-5 md:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-dashed border-[#fcf4ec]">
        <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider font-display">
          구조주의 이항대립 분석 모델 (Sony Headphone AD) 🎧
        </h4>
        <span className="text-[10px] bg-pink-550/15 bg-pink-50 text-pink-600 border border-pink-200 px-2 py-0.5 rounded-full font-bold">
          기호체계 분석
        </span>
      </div>

      <div className="space-y-4">
        {oppositions.map((item, index) => (
          <div 
            key={index} 
            className="group grid grid-cols-12 gap-2 items-center p-3 rounded-2xl bg-[#faf6f0]/50 hover:bg-[#faf6f0] border-2 border-transparent hover:border-[#ffd4dc] transition-all duration-300 shadow-sm"
          >
            {/* Sign A */}
            <div className="col-span-12 sm:col-span-5 flex items-center gap-2.5 justify-center sm:justify-end text-center sm:text-right">
              <span className="text-sm font-bold text-rose-600 tracking-tight transition-colors">
                {item.signA}
              </span>
              <div className="p-1.5 rounded-xl bg-rose-50 border border-rose-100 shadow-sm shrink-0">
                {item.iconA}
              </div>
            </div>

            {/* Tension Indicator */}
            <div className="col-span-12 sm:col-span-2 flex flex-col items-center justify-center py-2 sm:py-0">
              <span className="text-[9px] text-[#a19290] font-bold mb-1">{item.concept}</span>
              <div className="flex items-center gap-1 w-full max-w-[60px]">
                <div className="h-1 bg-gradient-to-r from-rose-200 to-emerald-250 flex-1 relative rounded-full">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-1.5 bg-white border-2 border-[#f3e6dd] rounded-full shadow-sm">
                    <ArrowLeftRight className="w-3 h-3 text-[#8b5e3c]" />
                  </div>
                </div>
              </div>
            </div>

            {/* Sign B */}
            <div className="col-span-12 sm:col-span-5 flex items-center gap-2.5 justify-center sm:justify-start text-center sm:text-left">
              <div className="p-1.5 rounded-xl bg-emerald-50 border border-emerald-100 shadow-sm shrink-0">
                {item.iconB}
              </div>
              <span className="text-sm font-bold text-emerald-600 tracking-tight transition-colors">
                {item.signB}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-4 bg-pink-50/50 border-2 border-[#ffd4dc] rounded-2xl text-left">
        <p className="text-xs text-[#5c4a49] leading-relaxed font-semibold">
          <strong className="text-pink-650">🌈 기호학적 의의:</strong> 소니 헤드폰 광고는 단순 상품 정보 전달을 넘어 <span className="underline decoration-pink-300 decoration-2 font-bold">소음 대비 침묵</span>, <span className="underline decoration-pink-300 decoration-2 font-bold">세상 대비 자아</span>라는 이항대립을 선제 정의하여, 브랜드를 단순 기기가 아닌 &lsquo;스스로 통제 가능한 독립 공간&rsquo;으로 의미화합니다.
        </p>
      </div>
    </div>
  );
}

