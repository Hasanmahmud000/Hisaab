import { useState, useEffect } from 'react';
import { 
  Calculator, 
  Scale, 
  Banknote, 
  Package, 
  Sun, 
  Moon, 
  ChevronRight, 
  RefreshCw,
  Info,
  ArrowRightLeft,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type CropType = 'paddy' | 'rice' | 'jute' | 'wheat' | 'mustard';

interface CropInfo {
  id: CropType;
  name: string;
  icon: string;
  color: string;
}

const CROPS: CropInfo[] = [
  { id: 'paddy', name: 'ধান', icon: '🌾', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600' },
  { id: 'rice', name: 'চাল', icon: '🍚', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' },
  { id: 'jute', name: 'পাট', icon: '🌿', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' },
  { id: 'wheat', name: 'গম', icon: '🌾', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600' },
  { id: 'mustard', name: 'সরিষা', icon: '🌼', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeCrop, setActiveCrop] = useState<CropType>('paddy');
  const [activeTab, setActiveTab] = useState<'convert' | 'price' | 'bags'>('convert');

  // Conversion State
  const [maund, setMaund] = useState<string>('');
  const [kg, setKg] = useState<string>('');
  
  // Price State
  const [pricePerMaund, setPricePerMaund] = useState<string>('');
  const [calcWeightMaund, setCalcWeightMaund] = useState<string>('');
  const [calcWeightKg, setCalcWeightKg] = useState<string>('');

  // Bag State
  const [bagCount, setBagCount] = useState<string>('');
  const [weightPerBag, setWeightPerBag] = useState<number>(40);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Maund to KG calculation
  const handleMaundChange = (val: string) => {
    setMaund(val);
    if (val === '') {
      setKg('');
    } else {
      setKg((parseFloat(val) * 40).toString());
    }
  };

  const handleKgChange = (val: string) => {
    setKg(val);
    if (val === '') {
      setMaund('');
    } else {
      setMaund((parseFloat(val) / 40).toString());
    }
  };

  // Format Bengali Weight
  const formatBengaliWeight = (totalKg: number) => {
    if (isNaN(totalKg) || totalKg === 0) return '০ মণ ০ কেজি';
    const m = Math.floor(totalKg / 40);
    const k = totalKg % 40;
    
    const toBengali = (num: number) => {
      const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return num.toString().split('').map(d => bengaliDigits[parseInt(d)] || d).join('');
    };

    let result = '';
    if (m > 0) result += `${toBengali(m)} মণ `;
    if (k > 0 || m === 0) result += `${toBengali(parseFloat(k.toFixed(2)))} কেজি`;
    
    return result.trim();
  };

  const toBengaliNum = (num: number | string) => {
    const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().split('').map(d => bengaliDigits[parseInt(d)] || d).join('');
  };

  // Price Calculations
  const pricePerKg = pricePerMaund ? (parseFloat(pricePerMaund) / 40) : 0;
  const totalWeightInKg = (parseFloat(calcWeightMaund || '0') * 40) + parseFloat(calcWeightKg || '0');
  const totalPrice = totalWeightInKg * pricePerKg;

  // Bag Calculations
  const totalBagKg = parseFloat(bagCount || '0') * weightPerBag;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 font-bengali text-slate-900 dark:text-slate-100 transition-colors duration-500">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card px-6 py-4 flex items-center justify-between border-b border-slate-200 dark:border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Calculator className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">এগ্রো-ক্যালকুলেটর</h1>
            <p className="text-[10px] uppercase tracking-widest opacity-50 font-sans font-semibold">Premium Agro Tools</p>
          </div>
        </div>
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2.5 rounded-full bg-slate-100 dark:bg-zinc-800 hover:scale-110 transition-transform active:scale-95"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
      </header>

      <main className="max-w-md mx-auto p-6 space-y-8 pb-24">
        
        {/* Crop Selector */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              ফসল নির্বাচন করুন
            </h2>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {CROPS.map((crop) => (
              <button
                key={crop.id}
                onClick={() => setActiveCrop(crop.id)}
                className={`flex-shrink-0 px-5 py-3 rounded-2xl flex flex-col items-center gap-2 transition-all duration-300 ${
                  activeCrop === crop.id 
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 scale-105' 
                    : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800'
                }`}
              >
                <span className="text-2xl">{crop.icon}</span>
                <span className="text-sm font-medium">{crop.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="flex p-1 bg-slate-200 dark:bg-zinc-900 rounded-2xl">
          {[
            { id: 'convert', label: 'রূপান্তর', icon: Scale },
            { id: 'price', label: 'দাম', icon: Banknote },
            { id: 'bags', label: 'বস্তা', icon: Package },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-white dark:bg-zinc-800 shadow-sm text-emerald-600 dark:text-emerald-400' 
                  : 'text-slate-500'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Calculator Sections */}
        <AnimatePresence mode="wait">
          {activeTab === 'convert' && (
            <motion.div
              key="convert"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="glass-card p-6 rounded-3xl border-l-4 border-l-blue-500">
                <div className="flex items-center gap-2 mb-6 text-blue-600 dark:text-blue-400">
                  <ArrowRightLeft className="w-5 h-5" />
                  <h3 className="font-bold">মণ ও কেজি রূপান্তর</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="relative">
                    <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2 block">মণ (৪০ কেজি = ১ মণ)</label>
                    <input
                      type="number"
                      value={maund}
                      onChange={(e) => handleMaundChange(e.target.value)}
                      placeholder="মণ লিখুন"
                      className="w-full bg-slate-100 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                    <div className="absolute right-4 top-[38px] text-slate-400 font-bold">মণ</div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <ArrowRightLeft className="w-5 h-5 text-blue-500 rotate-90" />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2 block">কেজি</label>
                    <input
                      type="number"
                      value={kg}
                      onChange={(e) => handleKgChange(e.target.value)}
                      placeholder="কেজি লিখুন"
                      className="w-full bg-slate-100 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-blue-500 transition-all"
                    />
                    <div className="absolute right-4 top-[38px] text-slate-400 font-bold">কেজি</div>
                  </div>
                </div>

                {kg && (
                  <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/30">
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-bold mb-1">হিসাব অনুযায়ী:</p>
                    <p className="text-2xl font-black text-blue-700 dark:text-blue-300">
                      {formatBengaliWeight(parseFloat(kg))}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'price' && (
            <motion.div
              key="price"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="glass-card p-6 rounded-3xl border-l-4 border-l-amber-500">
                <div className="flex items-center gap-2 mb-6 text-amber-600 dark:text-amber-400">
                  <Banknote className="w-5 h-5" />
                  <h3 className="font-bold">দামের হিসাব</h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2 block">প্রতি মণের দাম (টাকা)</label>
                    <input
                      type="number"
                      value={pricePerMaund}
                      onChange={(e) => setPricePerMaund(e.target.value)}
                      placeholder="মণের দাম লিখুন"
                      className="w-full bg-slate-100 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-amber-500 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2 block">মণ</label>
                      <input
                        type="number"
                        value={calcWeightMaund}
                        onChange={(e) => setCalcWeightMaund(e.target.value)}
                        placeholder="০"
                        className="w-full bg-slate-100 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-amber-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2 block">কেজি</label>
                      <input
                        type="number"
                        value={calcWeightKg}
                        onChange={(e) => setCalcWeightKg(e.target.value)}
                        placeholder="০"
                        className="w-full bg-slate-100 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-amber-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {pricePerMaund && (
                  <div className="mt-8 space-y-3">
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-800/30 flex justify-between items-center">
                      <span className="text-sm font-bold text-amber-700 dark:text-amber-400">প্রতি কেজির দাম:</span>
                      <span className="text-xl font-black text-amber-800 dark:text-amber-300">৳ {toBengaliNum(pricePerKg.toFixed(2))}</span>
                    </div>
                    
                    {(calcWeightMaund || calcWeightKg) && (
                      <div className="p-5 bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-500/20 text-white">
                        <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">মোট দাম</p>
                        <div className="flex justify-between items-end">
                          <p className="text-3xl font-black">৳ {toBengaliNum(totalPrice.toLocaleString('bn-BD', { maximumFractionDigits: 2 }))}</p>
                          <p className="text-[10px] font-bold opacity-80">{formatBengaliWeight(totalWeightInKg)}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'bags' && (
            <motion.div
              key="bags"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="glass-card p-6 rounded-3xl border-l-4 border-l-purple-500">
                <div className="flex items-center gap-2 mb-6 text-purple-600 dark:text-purple-400">
                  <Package className="w-5 h-5" />
                  <h3 className="font-bold">বস্তার হিসাব</h3>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-2 block">বস্তার সংখ্যা</label>
                    <input
                      type="number"
                      value={bagCount}
                      onChange={(e) => setBagCount(e.target.value)}
                      placeholder="বস্তার সংখ্যা লিখুন"
                      className="w-full bg-slate-100 dark:bg-zinc-800/50 border-none rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-purple-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider opacity-50 mb-3 block">প্রতি বস্তার ওজন (কেজি)</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[40, 45, 50, 55, 60, 65, 70, 75, 80].map((w) => (
                        <button
                          key={w}
                          onClick={() => setWeightPerBag(w)}
                          className={`py-2 rounded-xl text-sm font-bold transition-all ${
                            weightPerBag === w 
                              ? 'bg-purple-500 text-white shadow-md' 
                              : 'bg-slate-100 dark:bg-zinc-800 text-slate-500'
                          }`}
                        >
                          {toBengaliNum(w)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {bagCount && (
                  <div className="mt-8 space-y-4">
                    <div className="p-6 bg-purple-50 dark:bg-purple-900/20 rounded-3xl border border-purple-100 dark:border-purple-800/30 text-center">
                      <p className="text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-2">মোট ওজন</p>
                      <p className="text-3xl font-black text-purple-700 dark:text-purple-300 mb-1">
                        {formatBengaliWeight(totalBagKg)}
                      </p>
                      <p className="text-sm font-bold opacity-50">({toBengaliNum(totalBagKg)} কেজি)</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info Card */}
        <div className="p-4 bg-slate-100 dark:bg-zinc-900/50 rounded-2xl flex gap-3 items-start">
          <Info className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-slate-500 leading-relaxed">
            এই ক্যালকুলেটরটি ১ মণ = ৪০ কেজি আদর্শ হিসেবে তৈরি করা হয়েছে। ধান, চাল বা পাটের হিসাব করার সময় এটি সঠিক ফলাফল প্রদান করবে।
          </p>
        </div>

      </main>

      {/* Bottom Navigation (Mobile Style) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-t border-slate-200 dark:border-zinc-800 px-8 py-3 flex justify-around items-center z-50">
        <button className="flex flex-col items-center gap-1 text-emerald-500">
          <Calculator className="w-6 h-6" />
          <span className="text-[10px] font-bold">ক্যালকুলেটর</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <TrendingUp className="w-6 h-6" />
          <span className="text-[10px] font-bold">বাজার দর</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400">
          <Info className="w-6 h-6" />
          <span className="text-[10px] font-bold">সহায়তা</span>
        </button>
      </nav>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
