import React from 'react';
import { Crown, ShieldCheck, Phone, MapPin, MessageCircle, Clock, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050814] border-t border-cyan-500/15 pt-16 pb-24 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-cyan-500/10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400">
                <Crown className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-white uppercase tracking-tight font-['Outfit',sans-serif]">
                Aura <span className="text-cyan-400 font-light">Timepiece</span> Studio
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              বাংলাদেশে ১০০% খাঁটি সুইস ও জাপানিজ মুভমেন্টের লাক্সারি অটোমেটিক, ক্রোনোগ্রাফ ও মিনিমালিস্ট ঘড়ির বিশ্বস্ত প্রতিষ্ঠান। ২ বছরের আন্তর্জাতিক ওয়ারেন্টি ও ক্যাশ অন ডেলিভারি।
            </p>

            <div className="flex items-center gap-2 text-cyan-400">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span className="text-[11px] font-semibold text-slate-300">
                অথোরাইজড হরোলজি ডিলার ও ডিজিটাল ওয়ারেন্টি সেন্টার
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-['Outfit',sans-serif]">
              কালেকশন এক্সপ্লোরার (Collections)
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#catalog-section" className="hover:text-cyan-400 transition-colors">
                  অটোমেটিক স্কেলিটন ঘড়ি (Skeleton Automatics)
                </a>
              </li>
              <li>
                <a href="#catalog-section" className="hover:text-cyan-400 transition-colors">
                  স্যাফায়ার ক্রোনোগ্রাফ এডিশন (Sapphire Chronos)
                </a>
              </li>
              <li>
                <a href="#catalog-section" className="hover:text-cyan-400 transition-colors">
                  আল্ট্রা-স্লিম মিনিমালিস্ট সিরিজ (Minimalist Royale)
                </a>
              </li>
              <li>
                <a href="#catalog-section" className="hover:text-cyan-400 transition-colors">
                  ইতালিয়ান কাফস্কিন লেদার ঘড়ি (Vintage Leather)
                </a>
              </li>
              <li>
                <a href="#parcel-tracker-section" className="hover:text-cyan-400 transition-colors">
                  পার্সেল ট্র্যাকিং ও মেমো ভেরিফিকেশন (Track Parcel)
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Protection */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-['Outfit',sans-serif]">
              গ্রাহক নিরাপত্তা ও নিশ্চয়তা (Guarantees)
            </h4>
            <ul className="space-y-2.5 text-slate-300">
              <li>• ২ বছরের অফিসিয়াল আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি</li>
              <li>• ডেলিভারিম্যানের সামনে প্যাকেট খুলে চেক করার সুবিধা</li>
              <li>• ৭ দিনের সহজ রিপ্লেসমেন্ট ও এক্সচেঞ্জ গ্যারান্টি</li>
              <li>• ১০০% জেনুইন সুইস ও জাপানি সার্টিফাইড মুভমেন্ট</li>
              <li>• স্ক্র্যাচ-প্রুফ খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস</li>
            </ul>
          </div>

          {/* Atelier Contact & WhatsApp */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-['Outfit',sans-serif]">
              শো-রুম ও যোগাযোগ (Showroom & Concierge)
            </h4>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>লেভেল ৪, কনকর্ড বিলকিস টাওয়ার, মাদানী এভিনিউ, গুলশান-২, ঢাকা ১২১২</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
              <span className="font-mono text-slate-200">+880 1861-321806</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <a
                href="https://wa.me/8801861321806"
                target="_blank"
                rel="noreferrer"
                className="text-emerald-400 hover:underline font-semibold"
              >
                সরাসরি হোয়াটসঅ্যাপ হটলাইন (+8801861321806)
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[11px] text-slate-400 pt-1">
              <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span>সকাল ১০:০০টা — রাত ১০:০০টা (প্রতিদিন খোলা)</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 Aura Timepiece Studio (অরা টাইমপিস স্টুডিও). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">সারা বাংলাদেশে ক্যাশ অন ডেলিভারি ও ওপেন বক্স ভেরিফিকেশন প্রযোজ্য</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
