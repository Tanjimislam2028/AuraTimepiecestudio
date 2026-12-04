import React from 'react';
import { Crown, ShieldCheck, Phone, MapPin, MessageCircle, Clock, Shield } from 'lucide-react';

interface FooterProps {
  hotlinePhone?: string;
  contactEmail?: string;
  onNavigateAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  hotlinePhone = '+8801861321806',
  contactEmail = 'tanjimislam20267@gmail.com',
  onNavigateAdmin,
}) => {
  const waDigits = hotlinePhone.replace(/\D/g, '').replace(/^01/, '8801');

  return (
    <footer
      className="border-t pt-16 pb-24 text-xs"
      style={{
        backgroundColor: 'var(--theme-surface)',
        borderColor: 'var(--theme-border)',
        color: 'var(--theme-text-muted)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b"
          style={{ borderColor: 'var(--theme-border)' }}
        >
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl border flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--theme-accent-15)',
                  borderColor: 'var(--theme-accent-35)',
                  color: 'var(--theme-accent)',
                }}
              >
                <Crown className="w-5 h-5" />
              </div>
              <span
                className="text-base font-extrabold uppercase tracking-tight font-['Outfit',sans-serif]"
                style={{ color: 'var(--theme-text)' }}
              >
                AURA <span style={{ color: 'var(--theme-accent)' }}>TIMEPIECE</span> STUDIO
              </span>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
              বাংলাদেশে ১০০% খাঁটি সুইস ও জাপানিজ মুভমেন্টের লাক্সারি অটোমেটিক, ক্রোনোগ্রাফ ও মিনিমালিস্ট ঘড়ির বিশ্বস্ত প্রতিষ্ঠান।
            </p>

            <div className="flex items-center gap-2">
              <ShieldCheck
                className="w-4 h-4 shrink-0"
                style={{ color: 'var(--theme-accent)' }}
              />
              <span className="text-[11px] font-bold" style={{ color: 'var(--theme-text)' }}>
                অথোরাইজড হরোলজি ডিলার ও ওয়ারেন্টি সেন্টার
              </span>
            </div>
          </div>

          {/* Column 2: Collections */}
          <div>
            <h4
              className="text-xs font-extrabold uppercase tracking-wider mb-4 font-['Outfit',sans-serif]"
              style={{ color: 'var(--theme-text)' }}
            >
              কালেকশন এক্সপ্লোরার
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#catalog-section" className="hover:underline">
                  অটোমেটিক স্কেলিটন ঘড়ি
                </a>
              </li>
              <li>
                <a href="#catalog-section" className="hover:underline">
                  স্যাফায়ার ক্রোনোগ্রাফ এডিশন
                </a>
              </li>
              <li>
                <a href="#catalog-section" className="hover:underline">
                  আল্ট্রা-স্লিম মিনিমালিস্ট সিরিজ
                </a>
              </li>
              <li>
                <a href="#catalog-section" className="hover:underline">
                  ইতালিয়ান কাফস্কিন লেদার ঘড়ি
                </a>
              </li>
              <li>
                <a href="#parcel-tracker-section" className="hover:underline">
                  পার্সেল ট্র্যাকিং ও ওয়ারেন্টি ভেরিফিকেশন
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Guarantees */}
          <div>
            <h4
              className="text-xs font-extrabold uppercase tracking-wider mb-4 font-['Outfit',sans-serif]"
              style={{ color: 'var(--theme-text)' }}
            >
              গ্রাহক নিরাপত্তা ও নিশ্চয়তা
            </h4>
            <ul className="space-y-2.5">
              <li>• ২ বছরের অফিসিয়াল ডিজিটাল ওয়ারেন্টি</li>
              <li>• ডেলিভারিম্যানের সামনে প্যাকেট খুলে চেক করার সুবিধা</li>
              <li>• ৭ দিনের সহজ রিপ্লেসমেন্ট ও এক্সচেঞ্জ গ্যারান্টি</li>
              <li>• ১০০% জেনুইন সুইস ও জাপানি মুভমেন্ট</li>
              <li>• স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস</li>
            </ul>
          </div>

          {/* Column 4: Contact & Admin Link */}
          <div className="space-y-3">
            <h4
              className="text-xs font-extrabold uppercase tracking-wider mb-4 font-['Outfit',sans-serif]"
              style={{ color: 'var(--theme-text)' }}
            >
              শো-রুম ও যোগাযোগ
            </h4>
            <div className="flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: 'var(--theme-accent)' }}
              />
              <span>লেভেল ৪, কনকর্ড বিলকিস টাওয়ার, মাদানী এভিনিউ, গুলশান-২, ঢাকা ১২১২</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-accent)' }} />
              <span className="font-mono font-bold" style={{ color: 'var(--theme-text)' }}>
                {hotlinePhone}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#10B981] shrink-0" />
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noreferrer"
                className="text-[#10B981] hover:underline font-bold"
              >
                সরাসরি হোয়াটসঅ্যাপ সাপোর্ট
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[11px] pt-1">
              <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-accent)' }} />
              <span>সকাল ১০:০০টা — রাত ১০:০০টা (প্রতিদিন)</span>
            </div>
            <p className="text-[11px] font-mono opacity-80">{contactEmail}</p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p style={{ color: 'var(--theme-text)' }}>
            © ২০২৬ অরা টাইমপিস স্টুডিও (Aura Timepiece Studio)। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <div className="flex items-center gap-4">
            <span>সারা বাংলাদেশে ক্যাশ অন ডেলিভারি প্রযোজ্য</span>
            {onNavigateAdmin && (
              <a
                href="/admin"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateAdmin();
                }}
                className="inline-flex items-center gap-1 font-bold hover:underline"
                style={{ color: 'var(--theme-accent)' }}
              >
                <Shield className="w-3 h-3" />
                <span>Admin Panel</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
