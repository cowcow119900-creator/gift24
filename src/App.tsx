/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  CreditCard, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  Smartphone, 
  PhoneCall, 
  MessageCircle, 
  ChevronDown,
  AlertCircle,
  Loader2,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type GiftCardType = {
  id: string;
  name: string;
  rate: number;
  image: string;
};

const GIFT_CARDS: GiftCardType[] = [
  { id: 'culture', name: '컬쳐랜드', rate: 90, image: 'https://picsum.photos/seed/culture/100/100' },
  { id: 'happy', name: '문화상품권', rate: 90, image: 'https://picsum.photos/seed/happy/100/100' },
  { id: 'google', name: '구글기프트', rate: 95, image: 'https://picsum.photos/seed/google/100/100' },
  { id: 'tincash', name: '틴캐시', rate: 85, image: 'https://picsum.photos/seed/tincash/100/100' },
  { id: 'book', name: '도서문화상품권', rate: 88, image: 'https://picsum.photos/seed/book/100/100' },
];

const BANKS = [
  '국민은행', '신한은행', '우리은행', '하나은행', '농협은행', '기업은행', '카카오뱅크', '토스뱅크', '케이뱅크'
];

export default function App() {
  const [selectedCard, setSelectedCard] = useState<GiftCardType>(GIFT_CARDS[0]);
  const [amount, setAmount] = useState<string>('');
  const [pin, setPin] = useState(['', '', '', '']);
  const [bank, setBank] = useState('');
  const [account, setAccount] = useState('');
  const [holder, setHolder] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const formRef = useRef<HTMLDivElement>(null);
  const pinRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePinChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newPin = [...pin];
    newPin[index] = value.slice(0, 4);
    setPin(newPin);

    // Auto focus next
    if (value.length === 4 && index < 3) {
      pinRefs[index + 1].current?.focus();
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!amount || parseInt(amount) <= 0) newErrors.amount = '매입하실 금액을 입력해주세요.';
    if (pin.some(p => p.length < 4)) newErrors.pin = '핀번호를 모두 입력해주세요.';
    if (!bank) newErrors.bank = '은행을 선택해주세요.';
    if (!account) newErrors.account = '계좌번호를 입력해주세요.';
    if (!holder) newErrors.holder = '예금주명을 입력해주세요.';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Reset form
    setAmount('');
    setPin(['', '', '', '']);
    setAccount('');
    setHolder('');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-['Noto_Sans_KR'] text-slate-900 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <TrendingUp className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-blue-600">Gift24</span>
        </div>
        <div className="flex gap-3">
          <button className="text-slate-500 text-sm font-medium">로그인</button>
          <button className="bg-blue-600 text-white px-3 py-1.5 rounded-full text-sm font-bold">회원가입</button>
        </div>
      </header>

      <main className="max-w-md mx-auto">
        {/* Hero Section */}
        <section className="px-6 pt-10 pb-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-4 border border-blue-100"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            최대 95% 매입 / 24시간 자동처리
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold leading-tight mb-3"
          >
            상품권 <span className="text-blue-600">24시간</span><br />즉시 매입 서비스
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-medium mb-8"
          >
            회원가입 없이 3분 내 입금 완료!<br />
            업계 최고가 매입을 약속드립니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-4 mb-4"
          >
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="text-blue-600 w-5 h-5" />
              </div>
              <p className="text-[10px] text-slate-400 font-medium">평균 입금</p>
              <p className="text-sm font-bold">3분 이내</p>
            </div>
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="text-green-600 w-5 h-5" />
              </div>
              <p className="text-[10px] text-slate-400 font-medium">누적 거래</p>
              <p className="text-sm font-bold">15만건+</p>
            </div>
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-2">
                <Smartphone className="text-orange-600 w-5 h-5" />
              </div>
              <p className="text-[10px] text-slate-400 font-medium">시스템</p>
              <p className="text-sm font-bold">24시 자동</p>
            </div>
          </motion.div>
        </section>

        {/* Main Form Area */}
        <section ref={formRef} className="px-4 mb-8">
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 border border-slate-100">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <CreditCard className="text-blue-600 w-5 h-5" />
              상품권 정보 입력
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Card Type Selection */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">상품권 종류 선택</label>
                <div className="grid grid-cols-3 gap-2">
                  {GIFT_CARDS.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setSelectedCard(card)}
                      className={`relative p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                        selectedCard.id === card.id 
                        ? 'border-blue-600 bg-blue-50/50' 
                        : 'border-slate-100 bg-slate-50 hover:border-slate-200'
                      }`}
                    >
                      <img src={card.image} alt={card.name} className="w-8 h-8 rounded-full object-cover grayscale opacity-80" referrerPolicy="no-referrer" />
                      <span className={`text-[11px] font-bold ${selectedCard.id === card.id ? 'text-blue-700' : 'text-slate-500'}`}>
                        {card.name}
                      </span>
                      {selectedCard.id === card.id && (
                        <div className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white rounded-full p-0.5">
                          <CheckCircle2 className="w-3 h-3" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <div className="mt-3 bg-blue-50 p-2 rounded-lg flex justify-between items-center">
                  <span className="text-xs text-blue-700 font-medium">현재 매입 시세</span>
                  <span className="text-sm font-bold text-blue-700">{selectedCard.rate}%</span>
                </div>
              </div>

              {/* Amount Input */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">매입 금액 입력</label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="상품권 권면 금액을 입력하세요"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
                    className={`w-full h-12 px-4 pr-10 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm font-bold ${
                      errors.amount ? 'border-red-200 bg-red-50' : 'border-slate-100 bg-slate-50 focus:border-blue-600'
                    }`}
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">원</span>
                </div>
                {errors.amount && <p className="text-red-500 text-[11px] mt-1.5 flex items-center gap-1 font-medium"><AlertCircle className="w-3 h-3" /> {errors.amount}</p>}
                <div className="flex gap-2 mt-2">
                  {[10000, 30000, 50000, 100000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val.toString())}
                      className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold rounded-lg transition-colors"
                    >
                      +{val.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* PIN Input */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 block">상품권 핀번호 입력</label>
                <div className="flex gap-2">
                  {pin.map((val, idx) => (
                    <input
                      key={idx}
                      ref={pinRefs[idx]}
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      value={val}
                      onChange={(e) => handlePinChange(idx, e.target.value)}
                      placeholder="0000"
                      className={`w-full h-12 text-center text-lg font-bold rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                        errors.pin ? 'border-red-200 bg-red-50' : 'border-slate-100 bg-slate-50 focus:border-blue-600'
                      }`}
                    />
                  ))}
                </div>
                {errors.pin && <p className="text-red-500 text-[11px] mt-1.5 flex items-center gap-1 font-medium"><AlertCircle className="w-3 h-3" /> {errors.pin}</p>}
              </div>

              <div className="h-px bg-slate-100 my-2" />

              {/* Deposit Info */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-700">입금 받으실 계좌 정보</h3>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <select
                      value={bank}
                      onChange={(e) => setBank(e.target.value)}
                      className={`w-full h-12 pl-4 pr-10 appearance-none rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm font-medium ${
                        errors.bank ? 'border-red-200 bg-red-50' : 'border-slate-100 bg-slate-50 focus:border-blue-600'
                      }`}
                    >
                      <option value="">은행 선택</option>
                      {BANKS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  </div>
                  
                  <input
                    type="text"
                    placeholder="예금주 성함"
                    value={holder}
                    onChange={(e) => setHolder(e.target.value)}
                    className={`w-full h-12 px-4 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm font-medium ${
                      errors.holder ? 'border-red-200 bg-red-50' : 'border-slate-100 bg-slate-50 focus:border-blue-600'
                    }`}
                  />
                </div>

                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="계좌번호 (- 없이 입력)"
                  value={account}
                  onChange={(e) => setAccount(e.target.value.replace(/\D/g, ''))}
                  className={`w-full h-12 px-4 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-blue-100 text-sm font-medium ${
                    errors.account ? 'border-red-200 bg-red-50' : 'border-slate-100 bg-slate-50 focus:border-blue-600'
                  }`}
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>신청 상품권</span>
                  <span className="font-bold text-slate-700">{selectedCard.name}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500">
                  <span>매입 수수료 ({100 - selectedCard.rate}%)</span>
                  <span className="font-bold text-red-500">
                    {amount ? `-${(parseInt(amount) * (1 - selectedCard.rate / 100)).toLocaleString()}원` : '자동 계산'}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                  <span className="text-sm font-bold">최종 입금 예정액</span>
                  <span className="text-lg font-bold text-blue-600">
                    {amount ? `${(parseInt(amount) * (selectedCard.rate / 100)).toLocaleString()}원` : '실시간 계산중'}
                  </span>
                </div>
              </div>
            </form>
          </div>
        </section>

        {/* Gift Card List Section */}
        <section className="px-6 mb-12">
          <h2 className="text-lg font-bold mb-4">매입 가능한 상품권</h2>
          <div className="grid grid-cols-2 gap-3">
            {GIFT_CARDS.map(card => (
              <div key={card.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
                <img src={card.image} alt={card.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <p className="text-xs font-bold">{card.name}</p>
                  <p className="text-[10px] text-blue-600 font-bold">{card.rate}% 매입</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Notices */}
        <section className="px-6 mb-12">
          <div className="bg-slate-100/50 p-6 rounded-3xl">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-slate-400" />
              이용 전 주의사항
            </h3>
            <ul className="space-y-2 text-[11px] text-slate-500 leading-relaxed">
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                이미 사용된 핀번호나 잘못된 번호 입력 시 처리가 지연될 수 있습니다.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                타인 명의의 계좌로 신청 시 본인 확인 절차가 추가될 수 있습니다.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                은행 점검 시간(23:30 ~ 00:30)에는 입금이 다소 지연될 수 있습니다.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600 font-bold">•</span>
                도용된 상품권 판매 시 법적 처벌을 받을 수 있습니다.
              </li>
            </ul>
          </div>
        </section>

        {/* Customer Service */}
        <section className="px-6 mb-12 text-center">
          <p className="text-xs text-slate-400 font-medium mb-4">도움이 필요하신가요?</p>
          <div className="flex gap-3">
            <a href="tel:1588-0000" className="flex-1 bg-white border border-slate-200 py-3 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-sm">
              <PhoneCall className="w-4 h-4 text-blue-600" />
              전화 상담
            </a>
            <button className="flex-1 bg-[#FEE500] py-3 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold shadow-sm">
              <MessageCircle className="w-4 h-4 text-[#3C1E1E]" />
              카톡 상담
            </button>
          </div>
        </section>

        {/* Footer Info */}
        <footer className="px-6 py-8 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 leading-loose">
            Gift24 | 사업자등록번호: 123-45-67890 | 대표: 홍길동<br />
            서울특별시 강남구 테헤란로 123 | 통신판매업신고: 제2024-서울강남-0000호<br />
            © 2024 Gift24. All rights reserved.
          </p>
        </footer>
      </main>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-lg border-t border-slate-100 z-50">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`w-full h-14 rounded-2xl flex items-center justify-center gap-2 text-lg font-bold shadow-lg shadow-blue-200 transition-all active:scale-95 ${
              isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                처리 중...
              </>
            ) : (
              <>
                상품권 매입 신청하기
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 w-full max-w-xs text-center shadow-2xl"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-green-600 w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-2">신청 완료!</h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                정상적으로 접수되었습니다.<br />
                잠시만 기다려주시면<br />
                <span className="text-blue-600 font-bold">3분 내로 입금</span>됩니다.
              </p>
              <button 
                onClick={() => setShowSuccess(false)}
                className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold"
              >
                확인
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
