import { AuraSupabase } from './lib/supabase';

(function () {
  'use strict';
  // ==========================================
  // 1. DATA & CONSTANTS
  // ==========================================
  const HERO_IMAGE = '/src/assets/images/hero_luxury_watch_1794224903208.jpg';
  const GOOGLE_APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbw-EXSqQ9zzik_KdaDqsoFh1sOq-NxQT4DZe96zO00hJxptqOuvie4gQi07gvVDf4HH/exec';

  const INITIAL_WATCHES = [
    {
      id: 'ats-watch-01',
      title: 'Aura Sapphire Chronograph',
      category: 'chronograph',
      price: 18500,
      originalPrice: 22000,
      image: '/src/assets/images/watch_sapphire_chrono_1794224903453.jpg',
      caseDiameter: '৪২মিমি',
      strapMaterial: '৩১৬L সলিড স্টেইনলেস স্টিল',
      glass: 'স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল',
      movement: 'Seiko VK63 মেকা-কোয়ার্টজ হাইব্রিড',
      waterResistance: '১০ ATM (১০০ মিটার)',
      warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      stockStatus: 'In Stock',
      stockCount: 14,
      rating: 4.9,
      reviewCount: 38,
      highlights: [
        'হাই-প্রিসিশন জাপানিজ মেকা-কোয়ার্টজ মুভমেন্ট',
        '৩১৬এল সলিড স্টেইনলেস স্টিল',
        'স্ক্র্যাচ-প্রুফ সাফায়ার ক্রিস্টাল গ্লাস',
        '১০০ মিটার ওয়াটার রেজিস্ট্যান্স',
      ],
      description:
        'রয়্যাল মিডনাইট সানবার্স্ট ডায়াল ও জাপানিজ Seiko VK63 মেকা-কোয়ার্টজ ক্রোনোগ্রাফের অনবদ্য মেলবন্ধন—যা প্রতিটি কর্পোরেট মিটিং ও অভিজাত সন্ধ্যায় আপনার ব্যক্তিত্বে এনে দেবে রাজকীয় আভিজাত্য।',
      descriptionBn:
        'অরা সিগনেচার সিরিজের মাস্টারপিস—রয়্যাল ব্লু সানবার্স্ট ডায়ালে সূর্যের আলোর সূক্ষ্ম প্রতিফলন এবং মেকানিক্যাল-ফিল সুইপিং সেকেন্ড হ্যান্ড। ৩১৬এল সার্জিক্যাল-গ্রেড স্টিল ব্রেসলেট ও স্ক্র্যাচ-প্রুফ সাফায়ার গ্লাস বছরের পর বছর ধরে রাখবে নতুনের মতো উজ্জ্বলতা।',
      featured: true,
    },
    {
      id: 'ats-watch-02',
      title: 'Apex Skeleton Automatic',
      category: 'automatic',
      price: 26500,
      originalPrice: 31000,
      image: '/src/assets/images/watch_apex_automatic_1794224905196.jpg',
      caseDiameter: '৪৩মিমি',
      strapMaterial: 'ব্ল্যাক ব্যালিস্টিক কর্ডুরা ও লেদার',
      glass: 'ডাবল-ডোমড স্যাফায়ার ক্রিস্টাল',
      movement: 'Aura Calibre 8800 স্কেলিটন অটোমেটিক',
      waterResistance: '৫ ATM (৫০ মিটার)',
      warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      stockStatus: 'Limited Edition',
      stockCount: 5,
      rating: 5.0,
      reviewCount: 24,
      highlights: [
        'ব্যাটারিহীন সেলফ-উইন্ডিং অটোমেটিক ক্যালিবার',
        '৪২ ঘণ্টা পাওয়ার রিজার্ভ ওপেন-হার্ট ডায়াল',
        'ডাবল-ডোমড অ্যান্টি-গ্লেয়ার সাফায়ার গ্লাস',
        '৫০ মিটার ওয়াটার রেজিস্ট্যান্স',
      ],
      description:
        'বিস্ময়কর ওপেন-ওয়ার্কড স্কেলিটন আর্কিটেকচার, যেখানে প্রতিটি সচল গিয়ার ও ব্যালেন্স হুইলের স্পন্দন আপনার কব্জিতে জীবন্ত হয়ে ওঠে—ঘড়ি সংগ্রাহকদের স্বপ্নের কালেকশন।',
      descriptionBn:
        'ব্যাটারির ঝামেলাহীন ১০০% স্বয়ংক্রিয় মেকানিক্যাল প্রকৌশল। স্বচ্ছ স্কেলিটন ডায়ালের ভেতর সূক্ষ্ম গোল্ড-টোন্ড গিয়ার ও রুবি বিয়ারিংয়ের ছন্দময় গতি আপনাকে দেবে সুইস-গ্রেড হরোলজির অনন্য অভিজ্ঞতা।',
      featured: true,
    },
    {
      id: 'ats-watch-03',
      title: 'Aura Minimalist Silver Royale',
      category: 'minimalist',
      price: 12900,
      originalPrice: 15500,
      image: '/src/assets/images/watch_minimalist_silver_1794224905120.jpg',
      caseDiameter: '৪০মিমি',
      strapMaterial: 'ফাইন মিলানিজ মেশ স্টিল স্ট্র্যাপ',
      glass: 'হার্ডেন্ড স্যাফায়ার-কোটেড গ্লাস',
      movement: 'আল্ট্রা-স্লিম জাপানিজ কোয়ার্টজ',
      waterResistance: '৫ ATM (৫০ মিটার)',
      warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      stockStatus: 'In Stock',
      stockCount: 22,
      rating: 4.8,
      reviewCount: 42,
      highlights: [
        'আল্ট্রা-স্লিম ৭.২মিমি এরগোনমিক কেস প্রোফাইল',
        'অ্যাডজাস্টেবল ৩১৬এল মিলানিজ মেশ স্ট্র্যাপ',
        'স্ক্র্যাচ-প্রুফ সাফায়ার-কোটেড ক্রিস্টাল',
        '৫০ মিটার ওয়াটার রেজিস্ট্যান্স',
      ],
      description:
        'শার্টের কাফের নিচে অনায়াসে মানিয়ে যাওয়া ৭.২মিমি আল্ট্রা-স্লিম সিলভার মাস্টারপিস—ফর্মাল স্যুট কিংবা ক্যাজুয়াল লুকে মার্জিত রুচির নিখুঁত প্রকাশ।',
      descriptionBn:
        'আধুনিক মিনিমালিজমের অনন্য নিদর্শন। সানবার্স্ট রয়্যাল সিলভার ডায়াল, ফ্লেম-ব্লুড সূক্ষ্ম কাঁটা এবং ত্বকের সাথে আরামদায়কভাবে মিশে যাওয়া ম্যাগনেটিক মিলানিজ মেশ স্টিল স্ট্র্যাপ।',
      featured: true,
    },
    {
      id: 'ats-watch-04',
      title: 'Heritage Vintage Leather Edition',
      category: 'luxury-leather',
      price: 16800,
      originalPrice: 19500,
      image: '/src/assets/images/watch_vintage_leather_1794224905053.jpg',
      caseDiameter: '৪১মিমি',
      strapMaterial: 'খাঁটি ইতালিয়ান ফুল-গ্রেইন লেদার',
      glass: 'কার্ভড বক্স স্যাফায়ার ক্রিস্টাল',
      movement: '২১-জুয়েলস স্বয়ংক্রিয় অটোমেটিক ক্যালিবার',
      waterResistance: '৫ ATM (৫০ মিটার)',
      warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      stockStatus: 'In Stock',
      stockCount: 11,
      rating: 4.9,
      reviewCount: 29,
      highlights: [
        '২১-জুয়েলস স্বয়ংক্রিয় অটোমেটিক ডেট মুভমেন্ট',
        'হাতে সেলাই করা ইতালিয়ান ফুল-গ্রেইন লেদার',
        'কার্ভড বক্স সাফায়ার ক্রিস্টাল গ্লাস',
        '৫০ মিটার ওয়াটার রেজিস্ট্যান্স',
      ],
      description:
        'ক্লাসিক ভিন্টেজ শ্যাম্পেইন ডায়াল, রোজ-গোল্ড বেজেল এবং হাতে সেলাই করা খাঁটি ইতালিয়ান লেদারের উষ্ণ আভিজাত্য—প্রতিটি বিশেষ মুহূর্তকে করে তুলবে অবিস্মরণীয়।',
      descriptionBn:
        'চিরায়ত হেরিটেজ স্টাইলের সাথে আধুনিক অটোমেটিক প্রযুক্তি। রোজ-গোল্ড পলিশড কেস ও নরম কনিয়্যাক ইতালিয়ান কাফস্কিন লেদার স্ট্র্যাপ দীর্ঘ সময় পরলেও দেবে অতুলনীয় স্বাচ্ছন্দ্য।',
      featured: true,
    },
    {
      id: 'ats-watch-05',
      title: 'Executive Cyan Submariner Pro',
      category: 'automatic',
      price: 21500,
      originalPrice: 25000,
      image: '/src/assets/images/watch_executive_cyan_1794224922281.jpg',
      caseDiameter: '৪১.৫মিমি',
      strapMaterial: 'অয়েস্টার ব্রাশড ৩১৬L স্টিল',
      glass: 'সাইক্লপস লেন্স স্যাফায়ার ক্রিস্টাল',
      movement: 'সেলফ-উইন্ডিং NH35A অটোমেটিক (৪১ঘণ্টা)',
      waterResistance: '২০ ATM (২০০ মিটার ডাইভার)',
      warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      stockStatus: 'Few Left',
      stockCount: 4,
      rating: 4.9,
      reviewCount: 31,
      highlights: [
        'হাই-প্রিসিশন জাপানিজ NH35A অটোমেটিক মুভমেন্ট',
        '৩১৬এল অয়েস্টার ব্রাশড সলিড স্টেইনলেস স্টিল',
        'সাইক্লপস ডেট সাফায়ার ক্রিস্টাল ও সিরামিক বেজেল',
        '২০০ মিটার প্রফেশনাল ডাইভার ওয়াটার রেজিস্ট্যান্স',
      ],
      description:
        'গভীর সমুদ্রের আইস-সায়ান ডায়াল ও ১২০-ক্লিক সিরামিক রোটেটিং বেজেলসহ ২০০ মিটার ডাইভ-সার্টিফাইড টাইমপিস—শক্তি ও আভিজাত্যের চূড়ান্ত সমন্বয়।',
      descriptionBn:
        'প্রতিকূল পরিবেশেও অবিচল পারফরম্যান্স। স্ক্রু-ডাউন ওয়াটারপ্রুফ ক্রাউন, অন্ধকারে উজ্জ্বল সুইস-গ্রেড নিওন লুমিনাস ইনডেক্স এবং মজবুত ৩১৬এল সলিড স্টিল ব্রেসলেটসহ তৈরি।',
      featured: true,
    },
    {
      id: 'ats-watch-06',
      title: 'Obsidian Matte Chrono Stealth',
      category: 'chronograph',
      price: 19800,
      originalPrice: 24000,
      image: '/src/assets/images/hero_luxury_watch_1794224903208.jpg',
      caseDiameter: '৪২মিমি',
      strapMaterial: 'পিভিডি ম্যাট কার্বন স্টিল ব্রেসলেট',
      glass: 'অ্যান্টি-গ্লেয়ার স্যাফায়ার ক্রিস্টাল',
      movement: 'হাই-স্পিড স্প্লিট-সেকেন্ড ক্রোনোগ্রাফ',
      waterResistance: '১০ ATM (১০০ মিটার)',
      warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
      stockStatus: 'Limited Edition',
      stockCount: 6,
      rating: 5.0,
      reviewCount: 19,
      highlights: [
        'স্প্লিট-সেকেন্ড হাই-প্রিসিশন ক্রোনোগ্রাফ মুভমেন্ট',
        'পিভিডি ম্যাট কার্বন ৩১৬এল স্টেইনলেস স্টিল',
        'অ্যান্টি-গ্লেয়ার স্ক্র্যাচ-প্রুফ সাফায়ার ক্রিস্টাল',
        '১০০ মিটার ওয়াটার রেজিস্ট্যান্স',
      ],
      description:
        'সম্পূর্ণ স্টেলথ ম্যাট কার্বন ব্ল্যাক ফিনিশের ওপর মিডনাইট সায়ান অ্যাকসেন্ট—আধুনিক নেতৃত্ব ও আত্মবিশ্বাসী স্টাইল স্টেটমেন্টের প্রতীক।',
      descriptionBn:
        'রোদ কিংবা রাতের আলোতে রিফ্লেকশন-মুক্ত স্পষ্ট দৃশ্যমানতা। পিভিডি ডায়মন্ড-লাইক কার্বন কোটিং ঘড়িটিকে রাখে আঁচড়মুক্ত, আর ১০০ মিটার ওয়াটার রেজিস্ট্যান্স দেয় নিশ্চিন্ত ব্যবহারের স্বাধীনতা।',
      featured: false,
    },
  ];

  const INITIAL_REVIEWS = [
    {
      id: 'rev-01',
      name: 'জুবায়ের হোসেন',
      city: 'গুলশান-২, ঢাকা',
      rating: 5,
      date: '২ দিন আগে',
      watchModel: 'Aura Sapphire Chronograph',
      comment:
        'ঘড়ির ব্লু স্যাফায়ার ডায়াল আর সুইপিং হ্যান্ড সরাসরি রোদে ধরলে অপূর্ব লাগে! ২৪ ঘণ্টার মধ্যে গুলশানে হোম ডেলিভারি পেয়েছি। ডেলিভারি ভাই নিজেই প্যাকেট খুলে দেখতে দিয়েছেন, চেক করার পর ক্যাশ টাকা দিয়েছি। ডিজিটাল ওয়ারেন্টি কার্ড ও অরিজিনাল লেদার বক্স পেয়েছি। ১০০% রিকমেন্ডেড!',
      verified: true,
    },
    {
      id: 'rev-03',
      name: 'শাহরিয়ার কবির',
      city: 'জিন্দাবাজার, সিলেট',
      rating: 5,
      date: '২ সপ্তাহ আগে',
      watchModel: 'Heritage Vintage Leather Edition',
      comment:
        'ইতালিয়ান লেদার স্ট্র্যাপের ঘ্রাণ ও ফিনিশিং সত্যিকারের প্রিমিয়াম। ডায়ালের শ্যাম্পেইন কালার ও রোজ-গোল্ড কম্বিনেশন দেখতে খুবই আভিজাত্যপূর্ণ। ক্যাশ অন ডেলিভারিতে প্যাকেট খুলে চেক করে নিতে পারায় কোনো ঝুঁকি ছিল না। অরা টাইমপিস স্টুডিওকে ধন্যবাদ!',
      verified: true,
    },
    {
      id: 'rev-04',
      name: 'মাহমুদুর রহমান',
      city: 'উত্তরা সেক্টর ৪, ঢাকা',
      rating: 5,
      date: '৩ দিন আগে',
      watchModel: 'Executive Cyan Submariner Pro',
      comment:
        '২০০ মিটার ওয়াটারপ্রুফ সার্টিফাইড আর সিরামিক রোটেটিং বেজেলের ক্লিকের শব্দটা অসাধারণ। ডেলিভারি মাত্র ১২ ঘণ্টার মধ্যে এসেছে। ডিজিটাল ক্যাশ মেমোতে ইউনিক সিরিয়াল থাকায় ওয়ারেন্টি নিয়ে কোনো চিন্তা নেই।',
      verified: true,
    },
  ];

  const INITIAL_FAQS = [
    {
      id: 'faq-01',
      question: 'আপনাদের ঘড়িগুলো যে ১০০% আসল তার নিশ্চয়তা কী?',
      category: 'আসল পণ্যের নিশ্চয়তা',
      answer:
        'অরা টাইমপিস স্টুডিওর প্রতিটি ঘড়ির সাথে লেজার-খোদাইকৃত ইউনিক ডিজিটাল সিরিয়াল নম্বর, ট্যাম্পার-প্রুফ সিকিউরিটি হলোগ্রাফিক সিল এবং অফিশিয়াল অথেনটিসিটি সার্টিফিকেট প্রদান করা হয়। আমাদের সমস্ত মুভমেন্ট অনুমোদিত সুইস ও জাপানি হরোলজি কারখানা থেকে সরাসরি সংগৃহীত।',
    },
    {
      id: 'faq-02',
      question: 'ঘড়ির ওয়াটার রেজিস্ট্যান্স বা পানির সহনশীলতা (3ATM, 5ATM, 10ATM, 20ATM) কতটুকু?',
      category: 'ওয়াটার রেজিস্ট্যান্স গাইড',
      answer:
        '• ৩ ATM (৩০ মিটার): বৃষ্টির ফোঁটা বা হাত ধোয়ার পানি প্রতিরোধ করে; গোসল বা সাঁতারের জন্য নয়।\n• ৫ ATM (৫০ মিটার): নিয়মিত হাত ধোয়া, বৃষ্টি ও হালকা পানির ঝাপটায় সম্পূর্ণ নিরাপদ।\n• ১০ ATM / ২০ ATM (১০০–২০০ মিটার): স্ক্রু-ডাউন ক্রাউনসহ প্রফেশনাল ডাইভিং ও সাঁতার উপযোগী। পানিতে নামার আগে ক্রাউন শক্তভাবে আটকানো আছে কিনা নিশ্চিত করুন।',
    },
    {
      id: 'faq-03',
      question: '২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি সেবা কীভাবে পাওয়া যাবে?',
      category: 'অফিসিয়াল ২ বছর ওয়ারেন্টি',
      answer:
        'আপনার প্রতিটি ক্রয়ের সাথে পাচ্ছেন ২ বছরের সম্পূর্ণ মুভমেন্ট ও কারিগরি ওয়ারেন্টি, যা আপনার অর্ডার আইডি ও ওয়ারেন্টি সিরিয়াল নম্বরের (যেমন: ATS-2026-XXXX) মাধ্যমে ডিজিটালভাবে সংরক্ষিত থাকে।\n\nযেকোনো যান্ত্রিক বা সময় পরিমাপের ত্রুটিতে আমাদের হটলাইন বা হোয়াটসঅ্যাপে জানালে আমাদের প্রতিনিধি আপনার বাসা থেকে ঘড়ি সংগ্রহ করে সার্টিফাইড হরোলজিস্ট দ্বারা সম্পূর্ণ বিনামূল্যে সার্ভিসিং করে পৌঁছে দেবে।',
    },
    {
      id: 'faq-04',
      question: 'প্যাকেট খুলে দেখার নিয়ম ও ৭ দিনের রিপ্লেসমেন্ট সুবিধা কীভাবে কাজ করে?',
      category: 'প্যাকেট খুলে চেক ও রিটার্ন',
      answer:
        'আমরা সারা বাংলাদেশে ১০০% ওপেন-বক্স পরিদর্শনের সুবিধা দিচ্ছি। ডেলিভারিম্যানের সামনে প্যাকেট খুলে ঘড়ির ফিনিশিং, গ্লাস ও সকল ফাংশন ভালোভাবে চেক করে তারপর মূল্য পরিশোধ করবেন।\n\nপছন্দ না হলে বা কোনো অমিল পেলে ডেলিভারির সময়েই সাথে সাথে ফেরত দিতে পারবেন। এছাড়া ডেলিভারির পরও ৭ দিনের মধ্যে সহজ এক্সচেঞ্জ বা রিপ্লেসমেন্ট সুবিধা রয়েছে।',
    },
    {
      id: 'faq-05',
      question: 'বাংলাদেশের বিভিন্ন জেলায় ডেলিভারি চার্জ ও ডেলিভারির সময়সীমা কত?',
      category: 'ক্যাশ অন ডেলিভারি ও চার্জ',
      answer:
        'আমরা বাংলাদেশের ৬৪টি জেলাতেই দ্রুততম হোম ডেলিভারি দিচ্ছি:\n\n• ঢাকা সিটির ভেতরে: ডেলিভারি চার্জ মাত্র ৳৬০ (১২–২৪ ঘণ্টার মধ্যে এক্সপ্রেস ডেলিভারি)।\n• ঢাকার বাইরে সমগ্র বাংলাদেশ: ডেলিভারি চার্জ মাত্র ৳১২০ (৪৮–৭২ ঘণ্টার মধ্যে কুরিয়ার হোম ডেলিভারি)।\nসম্পূর্ণ ক্যাশ অন ডেলিভারি (COD) — অর্ডার করতে আগে কোনো অগ্রিম টাকা দিতে হবে না।',
    },
  ];

  const AI_KNOWLEDGE_BASE = [
    {
      keywords: ['delivery', 'charge', 'cost', 'fee', 'shipping', 'চার্জ', 'ডেলিভারি', 'শিপিং', 'প্যাকেট'],
      reply:
        'আমাদের ডেলিভারি চার্জ: ঢাকা সিটির ভেতরে মাত্র ৳৬০ (১২–২৪ ঘণ্টা এক্সপ্রেস) এবং ঢাকার বাইরে সমগ্র বাংলাদেশে ৳১২০ (৪৮–৭২ ঘণ্টা)। ডেলিভারিম্যানের সামনে প্যাকেট খুলে চেক করে ক্যাশ অন ডেলিভারিতে পেমেন্ট করতে পারবেন।',
    },
    {
      keywords: ['water', 'atm', 'resistance', 'rain', 'swimming', 'ওয়াটার', 'পানি', 'রেজিস্ট্যান্স', 'ওয়াটারপ্রুফ'],
      reply:
        'ওয়াটার রেজিস্ট্যান্স গাইড: ৩ATM হাত ধোয়া/বৃষ্টি; ৫ATM হালকা সাঁতার ও গোসল; ১০ATM/২০ATM সম্পূর্ণ ডাইভিং উপযোগী স্ক্রু-ডাউন ক্রাউনসহ। আমাদের Sapphire Chronograph ১০ATM এবং Submariner Pro ২০ATM সার্টিফাইড!',
    },
    {
      keywords: ['vk63', 'nh35', 'automatic', 'মুভমেন্ট', 'movement', 'কোয়ার্টজ', 'quartz'],
      reply:
        'Seiko VK63 মেকা-কোয়ার্টজ হলো হাইব্রিড মুভমেন্ট (নিখুঁত কোয়ার্টজ সময় + সুইপিং মেকানিক্যাল ক্রোনো হ্যান্ড)। আর NH35A ও Calibre 8800 হলো ১০০% সেলফ-উইন্ডিং অটোমেটিক মুভমেন্ট (হাতের নড়াচড়ায় চলে, ব্যাটারির প্রয়োজন হয় না)।',
    },
    {
      keywords: ['best', 'top', 'seller', 'popular', 'recommend', 'সেরা', 'জনপ্রিয়', 'কালেকশন', '২০২৬'],
      reply:
        '২০২৬ সালের সবচেয়ে জনপ্রিয় দুটি ঘড়ি: ১) Aura Sapphire Chronograph (৳১৮,৫০০) — রয়্যাল ব্লু সানবার্স্ট ডায়াল ও ১০ATM। ২) Apex Skeleton Automatic (৳২৬,৫০০) — ওপেন-ওয়ার্কড মেকানিক্যাল স্কেলিটন ডায়াল। দুটিতেই ২ বছরের ওয়ারেন্টি রয়েছে!',
    },
  ];

  const VALID_COUPONS = {
    AURA10: 0.1,
    VIP20: 0.2,
    HOROLOGY: 0.15,
    BDWATCH: 0.1,
  };

  const MODEL_MODES = [
    {
      id: 'general',
      name: 'হরোলজি পরামর্শদাতা',
      modelCode: 'gemini-4-hydrogen',
      badge: 'Gemini 4 Flash',
      description: 'সাধারণ হরোলজি পরামর্শ, ঘড়ির বৈশিষ্ট্য ও কেনাকাটায় সহায়তা',
      icon: 'compass',
      iconColor: 'text-[var(--theme-accent)]',
    },
    {
      id: 'fast',
      name: 'তাৎক্ষণিক উত্তর',
      modelCode: 'gemini-3.1-flash-lite',
      badge: 'Gemini 3.1 Flash-Lite',
      description: 'দ্রুততম সময়ে ডেলিভারি, মূল্য, স্টক ও সাধারণ জিজ্ঞাসা',
      icon: 'zap',
      iconColor: 'text-[var(--theme-accent)]',
    },
    {
      id: 'complex',
      name: 'গভীর বিশ্লেষণ বিশেষজ্ঞ',
      modelCode: 'gemini-4-argon',
      badge: 'Gemini 4 Argon',
      description: 'জটিল মেকানিক্যাল আর্কিটেকচার, ক্যালিবার বিশ্লেষণ ও তুলনা',
      icon: 'cpu',
      iconColor: 'text-[var(--theme-accent-hover)]',
    },
  ];

  const INITIAL_GREETING = {
    id: 'msg-init',
    sender: 'assistant',
    text: 'আসসালামু আলাইকুম! অরা টাইমপিস স্টুডিওতে আপনাকে স্বাগতম। আমি Aura Assistant (Gemini AI দ্বারা পরিচালিত)।\n\nআমাদের অরিজিনাল ঘড়ির মুভমেন্ট, স্যাফায়ার গ্লাস, ওয়াটারপ্রুফ রেটিং, প্রমো কোড এবং সারা বাংলাদেশে ক্যাশ অন ডেলিভারি সম্পর্কে যেকোনো প্রশ্ন করতে পারেন!',
    timestamp: 'এইমাত্র',
    modelUsed: 'gemini-4-hydrogen',
    chips: [
      '⌚ Seiko VK63 মেকা-কোয়ার্টজ এবং Automatic মুভমেন্টের পার্থক্য কী?',
      '🚚 সারা বাংলাদেশে ডেলিভারি ও প্যাকেট চেক করার নিয়ম কী?',
      '💧 ৩ATM, ৫ATM ও ২০ATM ওয়াটার রেজিস্ট্যান্সের পার্থক্য কী?',
      '🔥 ২০২৬ সালে সবচেয়ে জনপ্রিয় টপ-সেলিং ঘড়ি কোনগুলো?',
    ],
  };

  const ORDER_STATUS_BN = {
    'Order Placed': 'অর্ডার গৃহীত',
    Verified: 'ভেরিফাইড',
    Packed: 'প্যাকেজিং সম্পন্ন',
    'Out for Delivery': 'ডেলিভারিতে বের হয়েছে',
    Delivered: 'সফলভাবে ডেলিভার্ড',
  };
  function getStatusBn(status) {
    const raw = String(status || '').trim();
    if (ORDER_STATUS_BN[raw]) return ORDER_STATUS_BN[raw];
    const matchedKey = Object.keys(ORDER_STATUS_BN).find(
      (k) => k.toLowerCase() === raw.toLowerCase()
    );
    return matchedKey ? ORDER_STATUS_BN[matchedKey] : raw;
  }
  function getStockStatusBn(stockStatus) {
    if (stockStatus === 'Limited Edition') return 'লিমিটেড এডিশন';
    if (stockStatus === 'Few Left') return 'স্টক সীমিত';
    if (stockStatus === 'Out of Stock') return 'স্টক শেষ';
    return 'ইন স্টক';
  }

  const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  function toBanglaDigits(value) {
    return String(value ?? '').replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)] ?? d);
  }

  function calculateDiscountPercent(originalPrice, price) {
    const orig = Number(originalPrice) || 0;
    const sale = Number(price) || 0;
    if (orig <= 0 || sale <= 0 || orig <= sale) return 0;
    return Math.round(((orig - sale) / orig) * 100);
  }

  function getWatchHighlights(watch) {
    if (Array.isArray(watch.highlights) && watch.highlights.length > 0) {
      return watch.highlights;
    }
    return [
      watch.movement,
      watch.strapMaterial,
      watch.glass,
      watch.waterResistance ? `${watch.waterResistance} ওয়াটার রেজিস্ট্যান্স` : '১০০ মিটার ওয়াটার রেজিস্ট্যান্স',
    ].filter(Boolean);
  }

  // ==========================================
  // 2. UTILITIES
  // ==========================================
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatBDT(amount) {
    const rounded = Math.round(Number(amount) || 0);
    return '৳' + rounded.toLocaleString('en-US');
  }

  function calculateSubtotal(items) {
    return items.reduce((acc, item) => acc + item.price * Math.max(1, item.quantity), 0);
  }

  function getStoreTitle() {
    return (
      String(state?.siteSettings?.storeTitle || 'Aura Timepiece Studio').trim() ||
      'Aura Timepiece Studio'
    );
  }

  function renderStoreBrandHtml(rawTitle) {
    const title = String(rawTitle || 'Aura Timepiece Studio').trim() || 'Aura Timepiece Studio';
    if (title.toLowerCase() === 'aura timepiece studio') {
      return `Aura <span class="text-[var(--theme-accent)] font-light">Timepiece</span> <span class="block sm:inline">Studio</span>`;
    }
    return escapeHtml(title);
  }

  function isWatchOutOfStock(watch) {
    if (!watch) return true;
    return watch.stockStatus === 'Out of Stock' || (Number(watch.stockCount) || 0) <= 0;
  }

  function getOrCreateVisitorId() {
    try {
      let vid = localStorage.getItem('ats_visitor_id');
      if (!vid) {
        vid =
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? `ats-v-${crypto.randomUUID()}`
            : `ats-v-${Date.now()}-${Math.floor(100000 + Math.random() * 900000)}`;
        localStorage.setItem('ats_visitor_id', vid);
      }
      return vid;
    } catch {
      return `ats-v-session-${Date.now()}`;
    }
  }

  const lastWatchTouchAt = new Map();
  function recordWatchTouch(watch) {
    if (!watch || !watch.id) return;
    const now = Date.now();
    const prevTs = lastWatchTouchAt.get(watch.id) || 0;
    if (now - prevTs < 1200) return;
    lastWatchTouchAt.set(watch.id, now);

    const visitorId = getOrCreateVisitorId();
    let touchedIds = [];
    try {
      const raw = localStorage.getItem('ats_touched_watches');
      touchedIds = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(touchedIds)) touchedIds = [];
    } catch {
      touchedIds = [];
    }

    const alreadyTouched = touchedIds.includes(watch.id);
    const eventType = alreadyTouched ? 'revisit' : 'touch';
    if (!alreadyTouched) {
      touchedIds.push(watch.id);
      try {
        localStorage.setItem('ats_touched_watches', JSON.stringify(touchedIds));
      } catch {
        // Ignore storage errors
      }
    }

    const localEntry = {
      id: `local-${now}-${Math.floor(100 + Math.random() * 900)}`,
      watchId: watch.id,
      watchTitle: watch.title,
      visitorId,
      eventType,
      createdAt: new Date(now).toISOString(),
    };
    if (state?.adminAuthenticated && Array.isArray(state.productInteractions)) {
      state.productInteractions.unshift(localEntry);
    }

    AuraSupabase.recordProductInteraction({
      watchId: watch.id,
      watchTitle: watch.title,
      visitorId,
      eventType,
    }).catch(() => {});
  }

  let sharedAudioCtx = null;
  function playAdminAlertChime(forcePlay = false) {
    if (!forcePlay && !state?.adminSoundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') {
        sharedAudioCtx.resume().catch(() => {});
      }
      const now = sharedAudioCtx.currentTime;
      [880, 1174.66].forEach((freq, idx) => {
        const osc = sharedAudioCtx.createOscillator();
        const gain = sharedAudioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.12, now + idx * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.24);
        osc.connect(gain);
        gain.connect(sharedAudioCtx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.26);
      });
    } catch {
      // Ignore Web Audio API restrictions
    }
  }

  function getActivePromoConfig() {
    const code = String(state?.siteSettings?.activePromoCode || 'AURA10').trim().toUpperCase();
    const pct = Math.min(90, Math.max(0, Number(state?.siteSettings?.promoDiscountPercent ?? 10)));
    return { code, pct };
  }

  function getHotlineDisplay() {
    return String(state?.siteSettings?.hotlinePhone || '+8801861321806').trim() || '+8801861321806';
  }

  function getWhatsAppDigits() {
    const rawWa = String(state?.siteSettings?.whatsappNumber || getHotlineDisplay()).trim();
    const digits = rawWa.replace(/\D/g, '');
    if (digits.length === 11 && digits.startsWith('01')) return '88' + digits;
    if (digits.length >= 10) return digits;
    return '8801861321806';
  }

  function getContactEmail() {
    return String(state?.siteSettings?.contactEmail || 'tanjimislam20267@gmail.com').trim() || 'tanjimislam20267@gmail.com';
  }

  function calculateDiscount(subtotal, couponCode, promoObj = null) {
    if (!couponCode) return { discountAmount: 0, isValid: false, percentage: 0, label: '' };
    const cleanCode = couponCode.trim().toUpperCase();

    const matchedPromo =
      (promoObj && String(promoObj.code || '').toUpperCase() === cleanCode ? promoObj : null) ||
      (Array.isArray(state?.promoCodes)
        ? state.promoCodes.find((p) => p.active && String(p.code || '').toUpperCase() === cleanCode)
        : null);

    if (matchedPromo) {
      if (subtotal > 0 && subtotal < (Number(matchedPromo.minOrderAmount) || 0)) {
        return { discountAmount: 0, isValid: false, percentage: 0, label: '', minOrderNotMet: true, minOrderAmount: Number(matchedPromo.minOrderAmount) };
      }
      if (matchedPromo.usageLimit !== null && matchedPromo.usageLimit !== undefined && matchedPromo.usedCount >= matchedPromo.usageLimit) {
        return { discountAmount: 0, isValid: false, percentage: 0, label: '', limitReached: true };
      }
      if (matchedPromo.discountType === 'fixed') {
        const amt = Math.min(subtotal, Math.max(0, Math.round(Number(matchedPromo.discountValue) || 0)));
        const pct = subtotal > 0 ? Math.round((amt / subtotal) * 100) : 0;
        return {
          discountAmount: amt,
          isValid: true,
          percentage: pct,
          label: `${formatBDT(matchedPromo.discountValue)} ফ্ল্যাট ছাড়`,
        };
      }
      const pct = Math.min(90, Math.max(0, Number(matchedPromo.discountValue) || 0));
      return {
        discountAmount: Math.round(subtotal * (pct / 100)),
        isValid: true,
        percentage: Math.round(pct),
        label: `${Math.round(pct)}% মূল্যছাড়`,
      };
    }

    const activePromo = getActivePromoConfig();
    if (activePromo.code && cleanCode === activePromo.code && activePromo.pct > 0) {
      return {
        discountAmount: Math.round(subtotal * (activePromo.pct / 100)),
        isValid: true,
        percentage: Math.round(activePromo.pct),
        label: `${Math.round(activePromo.pct)}% মূল্যছাড়`,
      };
    }
    const rate = VALID_COUPONS[cleanCode];
    if (rate) {
      return {
        discountAmount: Math.round(subtotal * rate),
        isValid: true,
        percentage: Math.round(rate * 100),
        label: `${Math.round(rate * 100)}% মূল্যছাড়`,
      };
    }
    return { discountAmount: 0, isValid: false, percentage: 0, label: '' };
  }

  function calculateShipping(location) {
    const inside = Math.max(0, Number(state?.siteSettings?.insideCityFee ?? 60));
    const outside = Math.max(0, Number(state?.siteSettings?.outsideCityFee ?? 120));
    return location === 'inside' ? inside : outside;
  }

  function calculateGrandTotal(subtotal, discountAmount, shipping) {
    return Math.max(0, subtotal - discountAmount + shipping);
  }

  function normalizePhoneNumber(phone) {
    const digits = String(phone || '').trim().replace(/\D/g, '');
    if (digits.length === 13 && digits.startsWith('8801')) {
      return digits.slice(2);
    }
    return digits;
  }

  function validatePhoneNumber(phone) {
    const clean = normalizePhoneNumber(phone);
    return clean.length === 11 && /^01[3-9]\d{8}$/.test(clean);
  }

  function generateWarrantySerial(seed) {
    const suffix =
      typeof seed === 'number'
        ? seed.toString().padStart(4, '0')
        : String(seed).replace(/\D/g, '').slice(-4) || '7829';
    const randomAlpha = 'ATS' + Math.floor(100 + Math.random() * 900);
    return `ATS-2026-${suffix}-${randomAlpha.slice(-3)}`;
  }

  function buildOrderPayload(input) {
    const qty = Math.max(1, Number(input.quantity) || 1);
    const selectedWatch = qty > 1 ? `${input.watchTitle} (${qty} pcs)` : input.watchTitle;
    return {
      orderNumber: input.orderNumber,
      name: String(input.customerName || '').trim(),
      phone: String(input.phone || '').trim(),
      address: String(input.address || '').trim(),
      selectedWatch,
      shippingFee: Number(input.shippingFee) || 0,
      grandTotal: Number(input.grandTotal) || 0,
      quantity: qty,
      subtotal: Number(input.subtotal) || 0,
      discount: Number(input.discountAmount) || 0,
      couponCode: input.couponCode || '',
      deliveryArea: input.location === 'inside' ? 'Inside City (৳60)' : 'Outside City (৳120)',
      notes: String(input.notes || '').trim(),
      warrantySerial: input.warrantySerial,
      orderDate: input.orderDate,
    };
  }

  function buildWhatsAppOrderUrl(order, selectedWatchMeta) {
    const specLine = selectedWatchMeta
      ? `• *স্পেসিফিকেশন:* ${selectedWatchMeta.caseDiameter} | ${selectedWatchMeta.strapMaterial}`
      : null;
    const discountLine =
      order.discount > 0
        ? `• *প্রমো কোড (${order.couponCode || 'PROMO'}) ছাড়:* -${formatBDT(order.discount)}`
        : null;
    const messageLines = [
      `*নতুন লাক্সারি ঘড়ির অর্ডার — অরা টাইমপিস স্টুডিও (Aura Timepiece Studio)*`,
      `----------------------------------------`,
      `• *অর্ডার কোড (Order ID):* ${order.orderNumber}`,
      `• *ডিজিটাল ওয়ারেন্টি সিরিয়াল:* ${order.warrantySerial}`,
      `• *নির্বাচিত ঘড়ি (Watch):* ${order.watchTitle}`,
      specLine,
      `• *পরিমাণ (Qty):* ${order.quantity} টি`,
      `• *ঘড়ির মূল্য (Subtotal):* ${formatBDT(order.subtotal)}`,
      discountLine,
      `• *ডেলিভারি চার্জ (${order.location === 'inside' ? 'ঢাকা সিটির ভেতরে / Inside City' : 'ঢাকার বাইরে / Outside City'}):* ${formatBDT(order.shippingFee)}`,
      `• *সর্বমোট প্রদেয় টাকা (Grand Total):* ${formatBDT(order.grandTotal)}`,
      `----------------------------------------`,
      `• *গ্রাহকের নাম (Name):* ${order.customerName}`,
      `• *মোবাইল নম্বর (Phone):* ${order.phone}`,
      `• *ডেলিভারি ঠিকানা (Address):* ${order.address}`,
      order.notes ? `• *বিশেষ নির্দেশনা (Notes):* ${order.notes}` : null,
      `----------------------------------------`,
      `• *পেমেন্ট পদ্ধতি:* ১০০% ক্যাশ অন ডেলিভারি (Cash on Delivery)`,
      `• *ওয়ারেন্টি:* ২ বছরের আন্তর্জাতিক অফিসিয়াল ওয়ারেন্টি`,
    ].filter(Boolean);

    return `https://wa.me/${getWhatsAppDigits()}?text=${encodeURIComponent(messageLines.join('\n'))}`;
  }

  function submitOrderToGoogleSheet(payload) {
    return fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    }).then(() => ({ ok: true }));
  }


  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    container.innerHTML = `
      <div class="glass-panel fixed top-24 right-4 sm:right-6 z-[70] p-4 rounded-2xl border-[var(--theme-accent-55)] text-[var(--theme-text)] text-xs font-semibold shadow-[var(--theme-card-shadow-hover)] flex items-center gap-2.5 animate-fade-in">
        <i data-lucide="check-circle-2" class="w-4 h-4 text-[var(--theme-success-text)] shrink-0"></i>
        <span>${escapeHtml(msg)}</span>
      </div>
    `;
    refreshIcons();
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      container.innerHTML = '';
    }, 3000);
  }

  const DEFAULT_SEO_SETTINGS = {
    title: 'Aura Timepiece Studio | প্রিমিয়াম লাক্সারি ঘড়ির কালেকশন',
    description:
      'বাংলাদেশে ১০০% অরিজিনাল অটোমেটিক, ক্রোনোগ্রাফ ও মিনিমালিস্ট লাক্সারি ঘড়ির বিশ্বস্ত স্টুডিও — ২ বছরের আন্তর্জাতিক ওয়ারেন্টি ও ক্যাশ অন ডেলিভারি।',
    keywords:
      'Aura Timepiece Studio, luxury watch Bangladesh, automatic watch Dhaka, chronograph watch BD, sapphire crystal watch, প্রিমিয়াম ঘড়ি, লাক্সারি ঘড়ি',
  };

  const WEBSITE_THEMES = [
    {
      id: '#1',
      name: 'Royal Obsidian & Gold',
      nameBn: 'রয়্যাল অবসিডিয়ান ও গোল্ড',
      mode: 'dark',
      bg: '#09090B',
      surface: '#121216',
      surfaceElevated: '#1A1A22',
      text: '#F8FAFC',
      textMuted: '#A1A1AA',
      accent: '#D4AF37',
      accentHover: '#C5A059',
      accentContrast: '#09090B',
      border: 'rgba(212, 175, 55, 0.24)',
    },
    {
      id: '#2',
      name: 'Midnight Sapphire & Ice',
      nameBn: 'মিডনাইট স্যাফায়ার ও আইস',
      mode: 'dark',
      bg: '#060B19',
      surface: '#0E172A',
      surfaceElevated: '#16223B',
      text: '#F1F5F9',
      textMuted: '#94A3B8',
      accent: '#38BDF8',
      accentHover: '#0EA5E9',
      accentContrast: '#060B19',
      border: 'rgba(56, 189, 248, 0.24)',
    },
    {
      id: '#3',
      name: 'Emerald Vault & Champagne',
      nameBn: 'এমেরাল্ড ভল্ট ও শ্যাম্পেইন',
      mode: 'dark',
      bg: '#041410',
      surface: '#09221B',
      surfaceElevated: '#0F3329',
      text: '#ECFDF5',
      textMuted: '#A7F3D0',
      accent: '#EAB308',
      accentHover: '#CA8A04',
      accentContrast: '#041410',
      border: 'rgba(234, 179, 8, 0.24)',
    },
    {
      id: '#4',
      name: 'Velvet Burgundy & Rose Gold',
      nameBn: 'ভেলভেট বারগান্ডি ও রোজ গোল্ড',
      mode: 'dark',
      bg: '#16060B',
      surface: '#240A12',
      surfaceElevated: '#340F1A',
      text: '#FFF1F2',
      textMuted: '#FECDD3',
      accent: '#FB7185',
      accentHover: '#F43F5E',
      accentContrast: '#16060B',
      border: 'rgba(251, 113, 133, 0.25)',
    },
    {
      id: '#5',
      name: 'Carbon Stealth & Neon Cyan',
      nameBn: 'কার্বন স্টেলথ ও নিওন সায়ান',
      mode: 'dark',
      bg: '#0A0D12',
      surface: '#131822',
      surfaceElevated: '#1B2230',
      text: '#F8FAFC',
      textMuted: '#9CA3AF',
      accent: '#06B6D4',
      accentHover: '#22D3EE',
      accentContrast: '#0A0D12',
      border: 'rgba(6, 182, 212, 0.24)',
    },
    {
      id: '#6',
      name: 'Espresso Lounge & Bronze',
      nameBn: 'এসপ্রেসো লাউঞ্জ ও ব্রোঞ্জ',
      mode: 'dark',
      bg: '#130B06',
      surface: '#21140C',
      surfaceElevated: '#301D12',
      text: '#FEF3C7',
      textMuted: '#D6B89C',
      accent: '#D97706',
      accentHover: '#F59E0B',
      accentContrast: '#130B06',
      border: 'rgba(217, 119, 6, 0.25)',
    },
    {
      id: '#7',
      name: 'Royal Amethyst & Violet',
      nameBn: 'রয়্যাল অ্যামেথিস্ট ও ভায়োলেট',
      mode: 'dark',
      bg: '#0E0718',
      surface: '#1B0D2E',
      surfaceElevated: '#271342',
      text: '#FAF5FF',
      textMuted: '#D8B4FE',
      accent: '#A855F7',
      accentHover: '#9333EA',
      accentContrast: '#0E0718',
      border: 'rgba(168, 85, 247, 0.25)',
    },
    {
      id: '#8',
      name: 'Ivory Atelier & Classic Gold',
      nameBn: 'আইভরি অ্যাটেলিয়ার (লাইট)',
      mode: 'light',
      bg: '#FAF8F5',
      surface: '#FFFFFF',
      surfaceElevated: '#F3EFE8',
      text: '#18181B',
      textMuted: '#52525B',
      accent: '#B45309',
      accentHover: '#92400E',
      accentContrast: '#FFFFFF',
      border: 'rgba(180, 83, 9, 0.22)',
    },
    {
      id: '#9',
      name: 'Arctic Studio & Royal Blue',
      nameBn: 'আর্কটিক স্টুডিও ও ব্লু (লাইট)',
      mode: 'light',
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      surfaceElevated: '#EEF2F6',
      text: '#0F172A',
      textMuted: '#475569',
      accent: '#1D4ED8',
      accentHover: '#1E40AF',
      accentContrast: '#FFFFFF',
      border: 'rgba(29, 78, 216, 0.22)',
    },
    {
      id: '#10',
      name: 'Titanium Slate & Crimson',
      nameBn: 'টাইটানিয়াম স্লেট ও ক্রিমসন',
      mode: 'dark',
      bg: '#0D131F',
      surface: '#172033',
      surfaceElevated: '#202C46',
      text: '#F8FAFC',
      textMuted: '#94A3B8',
      accent: '#EF4444',
      accentHover: '#DC2626',
      accentContrast: '#FFFFFF',
      border: 'rgba(239, 68, 68, 0.25)',
    },
  ];

  function hexToRgba(hex, alpha) {
    const clean = String(hex || '').replace('#', '').trim();
    if (clean.length !== 6) return `rgba(212, 175, 55, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function normalizeThemeId(rawThemeId) {
    const cleaned = String(rawThemeId || '').trim();
    const matched = WEBSITE_THEMES.find((t) => t.id === cleaned);
    return matched ? matched.id : '#1';
  }

  function getThemeDefinition(themeId) {
    const id = normalizeThemeId(themeId);
    return WEBSITE_THEMES.find((t) => t.id === id) || WEBSITE_THEMES[0];
  }

  function applyThemeToDocument(themeId) {
    const theme = getThemeDefinition(themeId);
    const isLight = theme.mode === 'light';
    const rootEl = document.documentElement;
    const style = rootEl.style;

    // 8 core full-website palette CSS variables
    style.setProperty('--theme-bg', theme.bg);
    style.setProperty('--theme-surface', theme.surface);
    style.setProperty('--theme-surface-elevated', theme.surfaceElevated);
    style.setProperty('--theme-text', theme.text);
    style.setProperty('--theme-text-muted', theme.textMuted);
    style.setProperty('--theme-accent', theme.accent);
    style.setProperty('--theme-accent-contrast', theme.accentContrast);
    style.setProperty('--theme-border', theme.border);

    // Derived adaptive variables for opacity layers, shadows, and light/dark status contrast
    style.setProperty('--theme-bg-95', hexToRgba(theme.bg, 0.95));
    style.setProperty('--theme-bg-90', hexToRgba(theme.bg, 0.9));
    style.setProperty('--theme-bg-80', hexToRgba(theme.bg, 0.8));
    style.setProperty('--theme-bg-40', hexToRgba(theme.bg, 0.4));
    style.setProperty('--theme-surface-95', hexToRgba(theme.surface, 0.95));
    style.setProperty('--theme-surface-70', hexToRgba(theme.surface, 0.72));
    style.setProperty('--theme-accent-hover', theme.accentHover);
    style.setProperty('--theme-accent-10', hexToRgba(theme.accent, 0.1));
    style.setProperty('--theme-accent-15', hexToRgba(theme.accent, 0.15));
    style.setProperty('--theme-accent-20', hexToRgba(theme.accent, 0.2));
    style.setProperty('--theme-accent-30', hexToRgba(theme.accent, 0.3));
    style.setProperty('--theme-accent-40', hexToRgba(theme.accent, 0.4));
    style.setProperty('--theme-accent-55', hexToRgba(theme.accent, 0.55));
    style.setProperty('--theme-accent-80', hexToRgba(theme.accent, 0.8));

    style.setProperty(
      '--theme-border-subtle',
      isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.10)'
    );
    style.setProperty(
      '--theme-card-shadow',
      isLight
        ? `0 10px 30px -10px rgba(15, 23, 42, 0.10), 0 0 0 1px ${hexToRgba(theme.accent, 0.08)}`
        : `0 14px 38px -12px rgba(0, 0, 0, 0.88), 0 0 24px -12px ${hexToRgba(theme.accent, 0.14)}`
    );
    style.setProperty(
      '--theme-card-shadow-hover',
      isLight
        ? `0 16px 36px -10px rgba(15, 23, 42, 0.15), 0 0 20px -8px ${hexToRgba(theme.accent, 0.18)}`
        : `0 18px 44px -12px rgba(0, 0, 0, 0.95), 0 0 28px -10px ${hexToRgba(theme.accent, 0.24)}`
    );
    style.setProperty(
      '--theme-hero-shadow',
      isLight
        ? `0 20px 45px -15px rgba(15, 23, 42, 0.16), 0 0 32px -12px ${hexToRgba(theme.accent, 0.2)}`
        : `0 20px 50px rgba(0, 0, 0, 0.88), 0 0 40px -10px ${hexToRgba(theme.accent, 0.2)}`
    );
    style.setProperty(
      '--theme-backdrop',
      isLight ? 'rgba(15, 23, 42, 0.55)' : 'rgba(0, 0, 0, 0.80)'
    );

    // Semantic state colors tuned for AA contrast on both light and dark canvases
    style.setProperty('--theme-success-bg', isLight ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.15)');
    style.setProperty('--theme-success-border', isLight ? 'rgba(5, 150, 105, 0.35)' : 'rgba(16, 185, 129, 0.38)');
    style.setProperty('--theme-success-text', isLight ? '#047857' : '#6EE7B7');

    style.setProperty('--theme-danger-bg', isLight ? 'rgba(225, 29, 72, 0.10)' : 'rgba(239, 68, 68, 0.15)');
    style.setProperty('--theme-danger-border', isLight ? 'rgba(225, 29, 72, 0.35)' : 'rgba(239, 68, 68, 0.40)');
    style.setProperty('--theme-danger-text', isLight ? '#BE123C' : '#FCA5A5');

    style.setProperty('--theme-warning-bg', isLight ? 'rgba(217, 119, 6, 0.12)' : 'rgba(245, 158, 11, 0.15)');
    style.setProperty('--theme-warning-border', isLight ? 'rgba(217, 119, 6, 0.35)' : 'rgba(245, 158, 11, 0.40)');
    style.setProperty('--theme-warning-text', isLight ? '#B45309' : '#FCD34D');

    style.setProperty('--theme-info-bg', isLight ? 'rgba(2, 132, 199, 0.10)' : 'rgba(56, 189, 248, 0.15)');
    style.setProperty('--theme-info-border', isLight ? 'rgba(2, 132, 199, 0.35)' : 'rgba(56, 189, 248, 0.40)');
    style.setProperty('--theme-info-text', isLight ? '#0369A1' : '#7DD3FC');

    rootEl.setAttribute('data-theme', theme.id);
    rootEl.setAttribute('data-theme-mode', theme.mode);
    rootEl.classList.toggle('dark', !isLight);

    try {
      localStorage.setItem('aura_active_theme', theme.id);
    } catch {
      // Ignore storage quota errors
    }
    return theme;
  }

  function getCachedThemeHint() {
    try {
      return normalizeThemeId(localStorage.getItem('aura_active_theme') || '#1');
    } catch {
      return '#1';
    }
  }

  const DEFAULT_SITE_SETTINGS = {
    ...DEFAULT_SEO_SETTINGS,
    storeTitle: 'Aura Timepiece Studio',
    announcementText:
      'সারা দেশে ক্যাশ অন ডেলিভারি ও প্যাকেট খুলে চেক করার সুবিধা · ২ বছরের অফিসিয়াল ওয়ারেন্টি · হটলাইন: 01861321806',
    heroHeadline: 'সময়ের অমর আভিজাত্য ও নিখুঁত কারুকার্য — ১০০% অরিজিনাল লাক্সারি টাইমপিস',
    heroSubheadline:
      'খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস, সার্জিক্যাল-গ্রেড ৩১৬L স্টেইনলেস স্টিল এবং সার্টিফাইড সুইস ও জাপানিজ মেকানিক্যাল মুভমেন্টের রাজকীয় ঘড়ি। আমাদের ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি, এক্সপ্রেস হোম ডেলিভারি এবং সমগ্র বাংলাদেশে প্যাকেট খুলে চেক করে ক্যাশ অন ডেলিভারি সুবিধা।',
    hotlinePhone: '+8801861321806',
    whatsappNumber: '+8801861321806',
    contactEmail: 'tanjimislam20267@gmail.com',
    insideCityFee: 60,
    outsideCityFee: 120,
    activePromoCode: 'AURA10',
    promoDiscountPercent: 10,
    activeTheme: '#1',
  };

  function normalizeSiteSettings(input, fallback = DEFAULT_SITE_SETTINGS) {
    const safeInput = input && typeof input === 'object' ? input : {};
    const seo = normalizeSeoSettings(safeInput, fallback);
    const storeTitle =
      typeof safeInput.storeTitle === 'string' && safeInput.storeTitle.trim()
        ? safeInput.storeTitle.trim()
        : fallback.storeTitle;
    const announcementText =
      typeof safeInput.announcementText === 'string' && safeInput.announcementText.trim()
        ? safeInput.announcementText.trim()
        : fallback.announcementText;
    const heroHeadline =
      typeof safeInput.heroHeadline === 'string' && safeInput.heroHeadline.trim()
        ? safeInput.heroHeadline.trim()
        : fallback.heroHeadline;
    const heroSubheadline =
      typeof safeInput.heroSubheadline === 'string' && safeInput.heroSubheadline.trim()
        ? safeInput.heroSubheadline.trim()
        : fallback.heroSubheadline;
    const hotlinePhone =
      typeof safeInput.hotlinePhone === 'string' && safeInput.hotlinePhone.trim()
        ? safeInput.hotlinePhone.trim()
        : fallback.hotlinePhone;
    const whatsappNumber =
      typeof safeInput.whatsappNumber === 'string' && safeInput.whatsappNumber.trim()
        ? safeInput.whatsappNumber.trim()
        : hotlinePhone || fallback.whatsappNumber;
    const contactEmail =
      typeof safeInput.contactEmail === 'string' && safeInput.contactEmail.trim()
        ? safeInput.contactEmail.trim()
        : fallback.contactEmail;
    const insideCityFee =
      safeInput.insideCityFee !== undefined && safeInput.insideCityFee !== null && !Number.isNaN(Number(safeInput.insideCityFee))
        ? Math.max(0, Number(safeInput.insideCityFee))
        : fallback.insideCityFee;
    const outsideCityFee =
      safeInput.outsideCityFee !== undefined && safeInput.outsideCityFee !== null && !Number.isNaN(Number(safeInput.outsideCityFee))
        ? Math.max(0, Number(safeInput.outsideCityFee))
        : fallback.outsideCityFee;
    const activePromoCode =
      typeof safeInput.activePromoCode === 'string' && safeInput.activePromoCode.trim()
        ? safeInput.activePromoCode.trim().toUpperCase()
        : fallback.activePromoCode;
    const promoDiscountPercent =
      safeInput.promoDiscountPercent !== undefined && safeInput.promoDiscountPercent !== null && !Number.isNaN(Number(safeInput.promoDiscountPercent))
        ? Math.min(90, Math.max(0, Number(safeInput.promoDiscountPercent)))
        : fallback.promoDiscountPercent;
    const activeTheme = normalizeThemeId(safeInput.activeTheme || fallback.activeTheme || '#1');
    return {
      ...seo,
      storeTitle,
      announcementText,
      heroHeadline,
      heroSubheadline,
      hotlinePhone,
      whatsappNumber,
      contactEmail,
      insideCityFee,
      outsideCityFee,
      activePromoCode,
      promoDiscountPercent,
      activeTheme,
    };
  }

  function parseKeywordsList(keywordsRaw) {
    const seen = new Set();
    const result = [];
    for (const part of String(keywordsRaw || '').split(/[,،\n]+/)) {
      const cleaned = part.trim();
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(cleaned);
      }
    }
    return result;
  }

  function normalizeSeoSettings(input, fallback = DEFAULT_SEO_SETTINGS) {
    const safeInput = input && typeof input === 'object' ? input : {};
    const title =
      typeof safeInput.title === 'string' && safeInput.title.trim() ? safeInput.title.trim() : fallback.title;
    const description =
      typeof safeInput.description === 'string' && safeInput.description.trim()
        ? safeInput.description.trim()
        : fallback.description;
    const rawKeywords =
      typeof safeInput.keywords === 'string' ? parseKeywordsList(safeInput.keywords).join(', ') : '';
    const keywords = rawKeywords || fallback.keywords;
    return { title, description, keywords };
  }

  function evaluateSeoHealth(seo) {
    const titleLength = String(seo.title || '').trim().length;
    const descriptionLength = String(seo.description || '').trim().length;
    const keywordCount = parseKeywordsList(seo.keywords).length;
    const titleStatus = titleLength >= 30 && titleLength <= 60 ? 'optimal' : titleLength < 30 ? 'short' : 'long';
    const descriptionStatus =
      descriptionLength >= 120 && descriptionLength <= 160 ? 'optimal' : descriptionLength < 120 ? 'short' : 'long';
    return { titleLength, titleStatus, descriptionLength, descriptionStatus, keywordCount };
  }

  function upsertMetaTag(attrName, attrValue, content) {
    let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attrName, attrValue);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  }

  function applySeoMetaToDocument(seoSettings) {
    const seo = normalizeSeoSettings(seoSettings, DEFAULT_SEO_SETTINGS);
    const brandName = getStoreTitle();
    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:site_name', brandName);
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);

    const canonicalUrl = window.location.origin + window.location.pathname;
    upsertMetaTag('property', 'og:url', canonicalUrl);
    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const ldScript = document.getElementById('seo-jsonld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(
        {
          '@context': 'https://schema.org',
          '@type': 'Store',
          name: brandName,
          url: canonicalUrl,
          description: seo.description,
          keywords: seo.keywords,
        },
        null,
        2
      );
    }
  }

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      // Only personal shopping session (cart & wishlist) remains in local browser storage;
      // products, orders, reviews & site settings live centrally in Supabase.
      localStorage.setItem('aura_cart', JSON.stringify(state.cartItems));
      localStorage.setItem('aura_wishlist', JSON.stringify(Array.from(state.wishlistIds)));
    } catch {
      // Ignore storage quota errors
    }
  }

  function clearLegacyCloudLocalStorage() {
    try {
      ['aura_watches', 'aura_orders', 'aura_reviews', 'aura_seo'].forEach((k) => {
        localStorage.removeItem(k);
      });
    } catch {
      // Ignore storage errors
    }
  }

  // ==========================================
  // 3. APPLICATION STATE
  // ==========================================
  const state = {
    watches: INITIAL_WATCHES.slice(),
    cartItems: loadStorage('aura_cart', []),
    wishlistIds: new Set(loadStorage('aura_wishlist', [])),
    orders: [],
    sessionOrders: [],
    reviews: INITIAL_REVIEWS.slice(),
    faqs: INITIAL_FAQS,

    // UI & Filter state
    activeCategory: 'all',
    searchQuery: '',
    showSearchMobile: false,
    sortBy: 'featured',

    // Drawers & Modals
    isCartOpen: false,
    isWishlistOpen: false,
    quickViewWatchId: null,
    quickViewQty: 1,
    quickViewAdded: false,
    cashMemoOrder: null,
    serialCopied: false,
    isReviewModalOpen: false,
    reviewRating: 5,
    reviewDraftName: '',
    reviewDraftCity: '',
    reviewDraftModel: '',
    reviewDraftComment: '',
    reviewSubmitting: false,

    // Cart checkout state
    cartLocation: 'inside',
    cartCouponInput: '',
    cartAppliedCoupon: '',
    cartAppliedPromoObj: null,
    cartCouponFeedback: null,

    // Direct COD Order form state
    orderWatchId: INITIAL_WATCHES[0]?.id || '',
    orderQuantity: 1,
    orderLocation: 'inside',
    orderCustomerName: '',
    orderPhoneNumber: '',
    orderAddress: '',
    orderNotes: '',
    orderCouponInput: '',
    orderAppliedCoupon: '',
    orderAppliedPromoObj: null,
    orderCouponFeedback: null,
    orderPhoneError: '',
    orderFormError: '',
    orderSubmitting: false,
    orderSuccessOrder: null,
    cashMemoIsFreshSuccess: false,

    // Parcel Tracker state (populated only via secure track_order RPC or user's own session order)
    trackerSearchInput: '',
    trackerFoundOrder: null,
    trackerHasSearched: false,
    trackerLoading: false,
    trackerError: '',

    // FAQ state
    faqOpenId: INITIAL_FAQS[0]?.id || null,
    faqSearchQuery: '',

    // Chatbot state
    chatOpen: false,
    chatInput: '',
    chatIsTyping: false,
    chatSelectedMode: 'general',
    chatShowModeSelector: false,
    chatErrorNotice: null,
    chatMessages: [{ ...INITIAL_GREETING }],

    // Admin state (Supabase Email/Password Auth)
    isAdminOpen: false,
    adminAuthenticated: false,
    adminUserEmail: '',
    adminEmailInput: '',
    adminPasswordInput: '',
    adminAuthLoading: false,
    adminAuthError: '',
    adminActiveTab: 'orders',
    adminOrderSearch: '',
    adminOrderStatusFilter: 'all',
    adminProductSearch: '',
    adminProductStatusFilter: 'all',
    adminReviewSearch: '',
    adminReviewFilter: 'all',
    adminPromoSearch: '',
    adminProductModal: null, // { mode: 'add' | 'edit', draft: {...} }
    adminOrderModal: null, // { draft: {...} }
    adminReviewModal: null, // { mode: 'add' | 'edit', draft: {...} }
    adminPromoModal: null, // { mode: 'add' | 'edit', draft: {...} }
    adminConfirmModal: null, // { type: 'order' | 'product' | 'review' | 'promo' | 'analytics', id: string, title: string, message: string }
    adminOrdersLoading: false,
    adminSavingAction: false,

    // Multiple Promo Codes & Customer Engagement Analytics (Supabase-backed)
    promoCodes: [],
    productInteractions: [],

    // Live Alert Badges & Notification Sound State
    adminSoundEnabled: Boolean(loadStorage('ats_admin_sound', false)),
    adminAlertsInitialized: false,
    adminSeenOrderIds: new Set(),
    adminSeenReviewIds: new Set(),

    // Site Settings & SEO state (loaded from Supabase site_settings)
    seoSettings: { ...DEFAULT_SEO_SETTINGS },
    siteSettings: { ...DEFAULT_SITE_SETTINGS },
    adminSettingsDraft: { ...DEFAULT_SITE_SETTINGS },
    adminSeoDraftTitle: DEFAULT_SEO_SETTINGS.title,
    adminSeoDraftDescription: DEFAULT_SEO_SETTINGS.description,
    adminSeoDraftKeywords: DEFAULT_SEO_SETTINGS.keywords,
    adminSeoFeedback: '',
  };
  // ==========================================
  // 4. HEADER, HERO, CATALOG, QUICKVIEW, CART & WISHLIST
  // ==========================================
  const HEADER_CATEGORIES = [
    { label: 'সব ঘড়ি', value: 'all' },
    { label: 'অটোমেটিক', value: 'automatic' },
    { label: 'ক্রোনোগ্রাফ', value: 'chronograph' },
    { label: 'মিনিমালিস্ট', value: 'minimalist' },
    { label: 'লেদার সিরিজ', value: 'luxury-leather' },
  ];

  const FILTER_TABS = [
    { label: 'সব কালেকশন', value: 'all' },
    { label: 'অটোমেটিক', value: 'automatic' },
    { label: 'ক্রোনোগ্রাফ', value: 'chronograph' },
    { label: 'মিনিমালিস্ট', value: 'minimalist' },
    { label: 'লাক্সারি লেদার', value: 'luxury-leather' },
  ];

  function renderHeader() {
    const root = document.getElementById('header-root');
    if (!root) return;
    const cartCount = state.cartItems.reduce((acc, c) => acc + c.quantity, 0);
    const wishlistCount = state.wishlistIds.size;

    root.innerHTML = `
      <header class="sticky top-0 z-40 w-full backdrop-blur-xl bg-[var(--theme-bg-95)] border-b border-[var(--theme-border)] transition-all">
        <div class="bg-[var(--theme-surface)] border-b border-[var(--theme-border-subtle)] py-1.5 px-4 text-center">
          <p class="text-xs text-[var(--theme-text-muted)] font-medium tracking-wide flex items-center justify-center gap-2">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[var(--theme-accent)] inline shrink-0"></i>
            <span>${escapeHtml(state.siteSettings.announcementText || DEFAULT_SITE_SETTINGS.announcementText)}</span>
          </p>
        </div>
        <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between gap-2 sm:gap-4 h-16 sm:h-20 min-w-0">
            <a href="#" class="flex items-center gap-2 sm:gap-2.5 text-[var(--theme-text)] hover:text-[var(--theme-accent-hover)] transition-colors min-w-0 shrink sm:shrink-0 group">
              <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[var(--theme-accent-20)] to-[var(--theme-surface)] border border-[var(--theme-border-subtle)] flex items-center justify-center shadow-[0_0_15px_-3px_var(--theme-accent-30)] group-hover:border-[var(--theme-accent)] transition-all shrink-0">
                <i data-lucide="crown" class="w-4 h-4 sm:w-5 sm:h-5 text-[var(--theme-accent)] group-hover:scale-110 transition-transform"></i>
              </div>
              <div class="flex flex-col min-w-0">
                <span class="text-[11px] sm:text-base xl:text-lg font-bold tracking-tight text-[var(--theme-text)] font-['Outfit','Noto_Sans_Bengali',sans-serif] uppercase leading-tight">
                  ${renderStoreBrandHtml(getStoreTitle())}
                </span>
              </div>
            </a>

            <nav class="hidden lg:flex items-center gap-3 xl:gap-5 text-sm font-medium text-[var(--theme-text-muted)] shrink-0" id="desktop-nav-cats">
              ${HEADER_CATEGORIES.map(
                (cat) => `
                <button
                  type="button"
                  data-nav-cat="${cat.value}"
                  class="whitespace-nowrap py-1 transition-colors relative text-[11px] xl:text-xs tracking-wide uppercase font-semibold ${
                    state.activeCategory === cat.value ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
                  }"
                >
                  ${cat.label}
                  ${
                    state.activeCategory === cat.value
                      ? '<span class="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--theme-accent)] shadow-[0_0_8px_var(--theme-accent-80)]"></span>'
                      : ''
                  }
                </button>
              `
              ).join('')}
            </nav>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div class="relative hidden md:block w-36 xl:w-44">
                <input
                  id="desktop-search-input"
                  type="text"
                  placeholder="ঘড়ি বা স্পেক্স খুঁজুন..."
                  value="${escapeHtml(state.searchQuery)}"
                  class="w-full pl-8 pr-7 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-lg text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)] transition-all"
                />
                <i data-lucide="search" class="w-3.5 h-3.5 text-[var(--theme-text-muted)] absolute left-2.5 top-2.5 pointer-events-none"></i>
                <button
                  id="desktop-clear-search"
                  type="button"
                  class="${state.searchQuery ? '' : 'hidden '}absolute right-2 top-2.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
                  aria-label="Clear search"
                >
                  <i data-lucide="x" class="w-3.5 h-3.5"></i>
                </button>
              </div>

              <button
                id="mobile-search-toggle"
                type="button"
                class="md:hidden p-2 text-[var(--theme-text-muted)] hover:text-[var(--theme-accent-hover)] hover:bg-[var(--theme-surface-elevated)] rounded-lg transition-colors"
                aria-label="Toggle mobile search"
              >
                <i data-lucide="search" class="w-4 h-4 sm:w-5 sm:h-5"></i>
              </button>

              <button
                id="open-wishlist-btn"
                type="button"
                class="relative p-2 sm:p-2.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-accent-hover)] hover:bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl transition-all"
                aria-label="View Wishlist, ${wishlistCount} items"
              >
                <i data-lucide="heart" class="w-4 h-4 sm:w-5 sm:h-5"></i>
                <span
                  id="wishlist-badge"
                  class="${
                    wishlistCount > 0 ? 'flex' : 'hidden'
                  } absolute -top-1.5 -right-1.5 w-5 h-5 bg-[var(--theme-accent)] text-[var(--theme-accent-contrast)] font-bold text-[11px] rounded-full items-center justify-center shadow-[0_0_10px_var(--theme-accent-55)]"
                >
                  ${wishlistCount}
                </span>
              </button>

              <button
                id="open-cart-btn"
                type="button"
                class="btn-champagne-gold relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-2 font-semibold rounded-xl text-xs tracking-wider transition-all active:scale-95"
                aria-label="শপিং ব্যাগ খুলুন, ${cartCount} টি পণ্য"
              >
                <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                <span class="hidden sm:inline font-bold whitespace-nowrap">কার্ট</span>
                <span
                  id="cart-badge"
                  class="w-5 h-5 rounded-full bg-[var(--theme-bg)] text-[var(--theme-accent)] text-[11px] font-bold flex items-center justify-center border border-[var(--theme-border-subtle)]"
                >
                  ${cartCount}
                </span>
              </button>

              ${(() => {
                const pendingOrdAlerts = state.adminAuthenticated
                  ? state.orders.filter(
                      (o) => String(o.status || '').trim().toLowerCase() === 'order placed'
                    ).length
                  : 0;
                const unverifiedRevAlerts = state.adminAuthenticated
                  ? state.reviews.filter((r) => !r.verified).length
                  : 0;
                const totalAdminAlerts = pendingOrdAlerts + unverifiedRevAlerts;
                return `
                  <button
                    id="open-admin-btn"
                    type="button"
                    class="relative flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 bg-[var(--theme-surface)] hover:bg-[var(--theme-surface-elevated)] border border-[var(--theme-border-subtle)] hover:border-[var(--theme-accent)] text-[var(--theme-text)] hover:text-[var(--theme-accent-hover)] font-semibold rounded-xl text-[11px] sm:text-xs transition-all active:scale-95 whitespace-nowrap shrink-0 backdrop-blur-md"
                    aria-label="🔒 Admin"
                    title="🔒 Admin Panel"
                  >
                    <i data-lucide="${state.adminAuthenticated ? 'unlock' : 'lock'}" class="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0"></i>
                    <span>Admin</span>
                    ${
                      totalAdminAlerts > 0
                        ? `<span class="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold leading-none shadow-sm animate-pulse">${totalAdminAlerts}</span>`
                        : ''
                    }
                  </button>
                `;
              })()}
            </div>
          </div>

          <div id="mobile-search-box" class="${state.showSearchMobile ? '' : 'hidden '}md:hidden pb-4 pt-1">
            <div class="relative">
              <input
                id="mobile-search-input"
                type="text"
                placeholder="ঘড়ি, ডায়াল বা স্পেক্স খুঁজুন..."
                value="${escapeHtml(state.searchQuery)}"
                class="w-full pl-9 pr-9 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-lg text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]"
              />
              <i data-lucide="search" class="w-4 h-4 text-[var(--theme-text-muted)] absolute left-3 top-3.5 pointer-events-none"></i>
              <button
                id="mobile-clear-search"
                type="button"
                class="${state.searchQuery ? '' : 'hidden '}absolute right-3 top-3.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]"
                aria-label="Clear search"
              >
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            </div>
          </div>

          <div class="lg:hidden flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none text-xs" id="mobile-nav-cats">
            ${HEADER_CATEGORIES.map(
              (cat) => `
              <button
                type="button"
                data-nav-cat="${cat.value}"
                class="whitespace-nowrap px-3 py-1.5 rounded-lg font-medium tracking-wide uppercase transition-colors shrink-0 ${
                  state.activeCategory === cat.value
                    ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]'
                    : 'bg-[var(--theme-bg-90)] text-[var(--theme-text-muted)] border border-[var(--theme-border-subtle)]'
                }"
              >
                ${cat.label}
              </button>
            `
            ).join('')}
          </div>
        </div>
      </header>
    `;

    root.querySelectorAll('[data-nav-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-nav-cat');
        updateNavActiveStyles();
        renderCatalog();
        const el = document.getElementById('catalog-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });

    const desktopInput = document.getElementById('desktop-search-input');
    const desktopClear = document.getElementById('desktop-clear-search');
    const mobileInput = document.getElementById('mobile-search-input');
    const mobileClear = document.getElementById('mobile-clear-search');

    function syncSearch(val) {
      state.searchQuery = val;
      if (desktopInput && desktopInput.value !== val) desktopInput.value = val;
      if (mobileInput && mobileInput.value !== val) mobileInput.value = val;
      if (desktopClear) desktopClear.classList.toggle('hidden', !val);
      if (mobileClear) mobileClear.classList.toggle('hidden', !val);
      renderCatalog();
    }

    if (desktopInput) desktopInput.addEventListener('input', (e) => syncSearch(e.target.value));
    if (mobileInput) mobileInput.addEventListener('input', (e) => syncSearch(e.target.value));
    if (desktopClear) desktopClear.addEventListener('click', () => syncSearch(''));
    if (mobileClear) mobileClear.addEventListener('click', () => syncSearch(''));

    document.getElementById('mobile-search-toggle')?.addEventListener('click', () => {
      state.showSearchMobile = !state.showSearchMobile;
      document.getElementById('mobile-search-box')?.classList.toggle('hidden', !state.showSearchMobile);
      if (state.showSearchMobile) mobileInput?.focus();
    });

    document.getElementById('open-wishlist-btn')?.addEventListener('click', () => {
      state.isWishlistOpen = true;
      renderWishlistDrawer();
    });

    document.getElementById('open-cart-btn')?.addEventListener('click', () => {
      state.isCartOpen = true;
      renderCartDrawer();
    });

    document.getElementById('open-admin-btn')?.addEventListener('click', () => {
      state.isAdminOpen = true;
      state.adminSettingsDraft = { ...state.siteSettings };
      state.adminSeoDraftTitle = state.siteSettings.title;
      state.adminSeoDraftDescription = state.siteSettings.description;
      state.adminSeoDraftKeywords = state.siteSettings.keywords;
      state.adminSeoFeedback = '';
      renderAdminModal();
      if (state.adminAuthenticated) {
        refreshAdminProtectedData();
      } else {
        setTimeout(() => document.getElementById('admin-email-input')?.focus(), 100);
      }
    });

    refreshIcons();
  }

  function updateHeaderCounts() {
    const cartCount = state.cartItems.reduce((acc, c) => acc + c.quantity, 0);
    const wishlistCount = state.wishlistIds.size;
    const cartBadge = document.getElementById('cart-badge');
    const wishBadge = document.getElementById('wishlist-badge');
    const cartBtn = document.getElementById('open-cart-btn');
    const wishBtn = document.getElementById('open-wishlist-btn');
    if (cartBadge) cartBadge.textContent = String(cartCount);
    if (cartBtn) cartBtn.setAttribute('aria-label', `Open Cart Drawer, ${cartCount} items`);
    if (wishBadge) {
      wishBadge.textContent = String(wishlistCount);
      wishBadge.classList.toggle('hidden', wishlistCount <= 0);
      wishBadge.classList.toggle('flex', wishlistCount > 0);
    }
    if (wishBtn) wishBtn.setAttribute('aria-label', `View Wishlist, ${wishlistCount} items`);
  }

  function updateNavActiveStyles() {
    document.querySelectorAll('#desktop-nav-cats [data-nav-cat]').forEach((btn) => {
      const cat = btn.getAttribute('data-nav-cat');
      const active = cat === state.activeCategory;
      btn.className = `whitespace-nowrap py-1 transition-colors relative text-xs tracking-wider uppercase font-semibold ${
        active ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
      }`;
      const bar = btn.querySelector('span');
      if (active && !bar) {
        btn.insertAdjacentHTML(
          'beforeend',
          '<span class="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--theme-accent)] shadow-[0_0_8px_var(--theme-accent-80)]"></span>'
        );
      } else if (!active && bar) {
        bar.remove();
      }
    });
    document.querySelectorAll('#mobile-nav-cats [data-nav-cat]').forEach((btn) => {
      const cat = btn.getAttribute('data-nav-cat');
      const active = cat === state.activeCategory;
      btn.className = `whitespace-nowrap px-3 py-1.5 rounded-lg font-medium tracking-wide uppercase transition-colors shrink-0 ${
        active
          ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]'
          : 'bg-[var(--theme-bg-90)] text-[var(--theme-text-muted)] border border-[var(--theme-border-subtle)]'
      }`;
    });
  }

  function renderHero() {
    const root = document.getElementById('hero-root');
    if (!root) return;
    const rawHeadline =
      String(state.siteSettings.heroHeadline || DEFAULT_SITE_SETTINGS.heroHeadline).trim();
    const headlineParts = rawHeadline.split(/\s*[—|]\s*/);
    const headlinePrimary = headlineParts[0] || rawHeadline;
    const headlineHighlight = headlineParts.slice(1).join(' — ');
    const subheadline =
      String(state.siteSettings.heroSubheadline || DEFAULT_SITE_SETTINGS.heroSubheadline).trim();

    root.innerHTML = `
      <section class="relative overflow-hidden pt-8 pb-16 lg:py-20 border-b border-[var(--theme-border-subtle)] bg-gradient-to-b from-[var(--theme-bg)] via-[var(--theme-surface-70)] to-[var(--theme-bg)]">
        <div class="absolute top-1/4 -left-40 w-96 h-96 bg-[var(--theme-accent-15)] rounded-full blur-[140px] pointer-events-none"></div>
        <div class="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-[var(--theme-accent-15)] rounded-full blur-[160px] pointer-events-none"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div class="lg:col-span-7 space-y-6 text-left">
              <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--theme-surface)] backdrop-blur-md border border-[var(--theme-border-subtle)] text-[var(--theme-accent)] text-xs font-semibold tracking-wider shadow-[var(--theme-card-shadow)]">
                <span class="w-2 h-2 rounded-full bg-[var(--theme-accent)]"></span>
                <span>অফিসিয়াল ২০২৬ লাক্সারি কালেকশন · প্রিমিয়াম হরোলজি</span>
              </div>

              <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] font-extrabold text-[var(--theme-text)] tracking-tight leading-[1.2] font-['Noto_Sans_Bengali','Outfit',sans-serif] text-balance">
                ${escapeHtml(headlinePrimary)}
                ${
                  headlineHighlight
                    ? `<span class="block mt-2 bg-gradient-to-r from-[var(--theme-text)] via-[var(--theme-accent)] to-[var(--theme-accent-hover)] bg-clip-text text-transparent">
                         ${escapeHtml(headlineHighlight)}
                       </span>`
                    : ''
                }
              </h1>

              <p class="text-base sm:text-lg text-[var(--theme-text-muted)] leading-relaxed max-w-2xl font-normal">
                ${escapeHtml(subheadline)}
              </p>

              <div class="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="hero-explore-btn"
                  type="button"
                  class="btn-champagne-gold flex items-center gap-2.5 px-7 py-3.5 font-bold rounded-xl text-sm tracking-wider transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>কালেকশন দেখুন</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>

                <button
                  id="hero-cod-btn"
                  type="button"
                  class="flex items-center gap-2.5 px-6 py-3.5 bg-[var(--theme-surface)] hover:bg-[var(--theme-surface-elevated)] text-[var(--theme-text)] hover:text-[var(--theme-accent-hover)] font-semibold rounded-xl text-sm border border-[var(--theme-border-subtle)] hover:border-[var(--theme-accent)] backdrop-blur-md transition-all shadow-[var(--theme-card-shadow)]"
                >
                  <i data-lucide="message-circle" class="w-4 h-4 text-[var(--theme-accent)]"></i>
                  <span>সরাসরি ক্যাশ অন ডেলিভারি</span>
                </button>
              </div>

              <div class="pt-2 flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-[var(--theme-text-muted)]">
                <div class="flex items-center gap-1.5">
                  <i data-lucide="shield-check" class="w-4 h-4 text-[var(--theme-accent)] shrink-0"></i>
                  <span>লেজার সিরিয়াল ভেরিফিকেশন</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <i data-lucide="clock" class="w-4 h-4 text-[var(--theme-accent)] shrink-0"></i>
                  <span>২৪ ঘণ্টায় এক্সপ্রেস ডেলিভারি</span>
                </div>
                <div class="flex items-center gap-1.5">
                  <i data-lucide="truck" class="w-4 h-4 text-[var(--theme-accent)] shrink-0"></i>
                  <span>প্যাকেট খুলে দেখে পেমেন্ট</span>
                </div>
              </div>
            </div>

            <div class="lg:col-span-5 relative">
              <div class="glass-panel relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden p-2.5 border-[var(--theme-border)] shadow-[var(--theme-hero-shadow)]">
                <div class="relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-[var(--theme-bg)]">
                  <img
                    src="${HERO_IMAGE}"
                    alt="অরা টাইমপিস স্টুডিও ফ্ল্যাগশিপ লাক্সারি ক্রোনোগ্রাফ"
                    class="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    referrerpolicy="no-referrer"
                  />
                  <div class="absolute bottom-3 left-3 right-3 p-3 rounded-xl backdrop-blur-xl bg-[var(--theme-surface-95)] border border-[var(--theme-border)] flex items-center justify-between shadow-[var(--theme-card-shadow)]">
                    <div>
                      <span class="text-[11px] font-bold text-[var(--theme-accent)] tracking-wider block">
                        সেরা কালেকশন · বিশেষ মাস্টারপিস
                      </span>
                      <span class="text-sm font-semibold text-[var(--theme-text)]">
                        Aura Chrono Royale · Calibre VK63
                      </span>
                    </div>
                    <div class="text-right">
                      <span class="text-xs text-[var(--theme-text-muted)] block line-through">৳২৪,০০০</span>
                      <span class="text-sm font-bold text-[var(--theme-accent)] tabular-nums">৳১৮,৫০০</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-[var(--theme-border-subtle)]">
            <div class="glass-panel glass-panel-hover p-4 rounded-xl flex items-center gap-3.5">
              <div class="w-10 h-10 rounded-lg bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] flex items-center justify-center shrink-0">
                <i data-lucide="award" class="w-5 h-5 text-[var(--theme-accent)]"></i>
              </div>
              <div>
                <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wider">১০০% আসল পণ্য</h4>
                <p class="text-[11px] text-[var(--theme-text-muted)]">খাঁটি সুইস ও জাপানিজ মুভমেন্ট</p>
              </div>
            </div>

            <div class="glass-panel glass-panel-hover p-4 rounded-xl flex items-center gap-3.5">
              <div class="w-10 h-10 rounded-lg bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] flex items-center justify-center shrink-0">
                <i data-lucide="shield-check" class="w-5 h-5 text-[var(--theme-accent)]"></i>
              </div>
              <div>
                <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wider">২ বছর অফিসিয়াল ওয়ারেন্টি</h4>
                <p class="text-[11px] text-[var(--theme-text-muted)]">ডিজিটাল কার্ড ও ফ্রি সার্ভিস</p>
              </div>
            </div>

            <div class="glass-panel glass-panel-hover p-4 rounded-xl flex items-center gap-3.5">
              <div class="w-10 h-10 rounded-lg bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] flex items-center justify-center shrink-0">
                <i data-lucide="truck" class="w-5 h-5 text-[var(--theme-accent)]"></i>
              </div>
              <div>
                <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wider">ক্যাশ অন ডেলিভারি</h4>
                <p class="text-[11px] text-[var(--theme-text-muted)]">প্যাকেট খুলে দেখে পেমেন্ট দিন</p>
              </div>
            </div>

            <div class="glass-panel glass-panel-hover p-4 rounded-xl flex items-center gap-3.5">
              <div class="w-10 h-10 rounded-lg bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] flex items-center justify-center shrink-0">
                <i data-lucide="clock" class="w-5 h-5 text-[var(--theme-accent)]"></i>
              </div>
              <div>
                <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wider">দ্রুততম হোম ডেলিভারি</h4>
                <p class="text-[11px] text-[var(--theme-text-muted)]">ঢাকা ২৪ ঘণ্টা · সারা দেশ ৪৮–৭২ ঘণ্টা</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    document.getElementById('hero-explore-btn')?.addEventListener('click', () => {
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('hero-cod-btn')?.addEventListener('click', () => {
      document.getElementById('direct-order-section')?.scrollIntoView({ behavior: 'smooth' });
    });
    refreshIcons();
  }

  function getFilteredWatches() {
    let result = state.watches.slice();
    if (state.activeCategory !== 'all') {
      result = result.filter((w) => w.category === state.activeCategory);
    }
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim();
      result = result.filter(
        (w) =>
          w.title.toLowerCase().includes(q) ||
          w.description.toLowerCase().includes(q) ||
          (w.descriptionBn && w.descriptionBn.toLowerCase().includes(q)) ||
          w.strapMaterial.toLowerCase().includes(q) ||
          w.movement.toLowerCase().includes(q) ||
          w.caseDiameter.toLowerCase().includes(q)
      );
    }
    if (state.sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return result;
  }

  function renderCatalog() {
    const root = document.getElementById('catalog-root');
    if (!root) return;
    const watches = getFilteredWatches();

    root.innerHTML = `
      <section id="catalog-section" class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div class="flex items-center gap-2 text-[var(--theme-accent)] text-xs font-bold tracking-wider mb-1.5">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              <span>প্রিমিয়াম হরোলজি কালেকশন · ১০০% অরিজিনাল</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)] tracking-tight font-['Noto_Sans_Bengali','Outfit',sans-serif]">
              অরা লাক্সারি টাইমপিস কালেকশন
            </h2>
            <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
              হাতে সংযোজিত মেকানিক্যাল ও ক্রোনো মুভমেন্ট, জেনুইন স্যাফায়ার ক্রিস্টাল গ্লাস এবং ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি।
            </p>
          </div>

          <div class="flex items-center gap-3">
            <div class="flex items-center gap-2 bg-[var(--theme-surface)] backdrop-blur-md border border-[var(--theme-border-subtle)] px-3.5 py-2 rounded-xl text-xs text-[var(--theme-text)]">
              <i data-lucide="sliders-horizontal" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
              <label for="sort-select" class="text-[var(--theme-text-muted)]">সাজান:</label>
              <select id="sort-select" class="bg-transparent text-[var(--theme-accent)] font-semibold focus:outline-none cursor-pointer">
                <option value="featured" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${state.sortBy === 'featured' ? 'selected' : ''}>জনপ্রিয় মডেল</option>
                <option value="price-asc" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${state.sortBy === 'price-asc' ? 'selected' : ''}>দাম: কম থেকে বেশি</option>
                <option value="price-desc" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${state.sortBy === 'price-desc' ? 'selected' : ''}>দাম: বেশি থেকে কম</option>
                <option value="rating" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${state.sortBy === 'rating' ? 'selected' : ''}>সেরা রেটিং</option>
              </select>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 p-1.5 bg-[var(--theme-surface)] backdrop-blur-md border border-[var(--theme-border-subtle)] rounded-2xl overflow-x-auto scrollbar-none mb-8">
          ${FILTER_TABS.map(
            (tab) => `
            <button
              type="button"
              data-filter-cat="${tab.value}"
              class="px-4 py-2 text-xs font-semibold rounded-xl tracking-wider transition-all whitespace-nowrap shrink-0 ${
                state.activeCategory === tab.value
                  ? 'btn-champagne-gold font-bold'
                  : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg-80)]'
              }"
            >
              ${tab.label}
            </button>
          `
          ).join('')}
        </div>

        ${
          state.searchQuery
            ? `
          <div class="mb-6 p-3 rounded-xl bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] flex items-center justify-between text-xs text-[var(--theme-text-muted)]">
            <span>অনুসন্ধানের ফলাফল <strong class="text-[var(--theme-accent)]">"${escapeHtml(state.searchQuery)}"</strong> (${watches.length}টি ঘড়ি পাওয়া গেছে)</span>
            <button type="button" id="catalog-clear-search" class="flex items-center gap-1 text-[var(--theme-accent)] hover:underline font-semibold">
              <i data-lucide="rotate-ccw" class="w-3 h-3"></i>
              <span>ফিল্টার মুছুন</span>
            </button>
          </div>
        `
            : ''
        }

        ${
          watches.length > 0
            ? `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            ${watches
              .map((w) => {
                const isWishlisted = state.wishlistIds.has(w.id);
                const isOos = isWatchOutOfStock(w);
                const effectiveStockStatus = isOos ? 'Out of Stock' : w.stockStatus;
                const stockBadgeLabel = getStockStatusBn(effectiveStockStatus);
                const discountPct = calculateDiscountPercent(w.originalPrice, w.price);
                const highlights = getWatchHighlights(w).slice(0, 4);
                const descText = w.descriptionBn || w.description || '';
                const badgeCls =
                  effectiveStockStatus === 'Limited Edition'
                    ? 'bg-[var(--theme-surface-95)] text-[var(--theme-accent)] border border-[var(--theme-border)]'
                    : effectiveStockStatus === 'Few Left'
                    ? 'bg-[var(--theme-surface-95)] text-[var(--theme-danger-text)] border border-[var(--theme-danger-border)]'
                    : effectiveStockStatus === 'Out of Stock'
                    ? 'bg-[var(--theme-surface-95)] text-[var(--theme-danger-text)] border border-rose-500/40'
                    : 'bg-[var(--theme-surface-95)] text-[var(--theme-success-text)] border border-[var(--theme-success-border)]';

                return `
                  <article
                    data-card-quickview="${escapeHtml(w.id)}"
                    class="glass-panel glass-panel-hover ${w.featured ? "border-[var(--theme-border)]" : ""} group relative flex flex-col rounded-2xl cursor-pointer overflow-hidden ${isOos ? 'opacity-90' : ''}"
                  >
                    <div class="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-start justify-between pointer-events-none gap-2">
                      <div class="flex flex-col gap-1.5 items-start">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="px-2.5 py-1 text-[11px] font-semibold tracking-wide rounded-md shadow-sm backdrop-blur-md pointer-events-auto ${badgeCls}">
                            ${stockBadgeLabel}
                          </span>
                        </div>
                        <span class="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-[var(--theme-accent)] bg-[var(--theme-surface-95)] border border-[var(--theme-border)] rounded-md backdrop-blur-md shadow-sm">
                          <i data-lucide="shield-check" class="w-3 h-3 text-[var(--theme-accent)]"></i>
                          <span>২ বছর ওয়ারেন্টি</span>
                        </span>
                      </div>
                      <button
                        type="button"
                        data-wishlist-toggle="${escapeHtml(w.id)}"
                        class="p-2 rounded-xl backdrop-blur-md transition-all pointer-events-auto shrink-0 shadow-sm ${
                          isWishlisted
                            ? 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.6)]'
                            : 'bg-[var(--theme-surface-95)] text-[var(--theme-text-muted)] hover:text-[var(--theme-danger-text)] border border-[var(--theme-border-subtle)] hover:border-rose-400/50'
                        }"
                        aria-label="${isWishlisted ? escapeHtml(w.title) + ' উইশলিস্ট থেকে সরান' : escapeHtml(w.title) + ' উইশলিস্টে যোগ করুন'}"
                      >
                        <i data-lucide="heart" class="w-4 h-4 ${isWishlisted ? 'fill-current' : ''}"></i>
                      </button>
                    </div>

                    <div class="relative aspect-[4/3] w-full bg-[var(--theme-bg)] overflow-hidden">
                      <img
                        src="${escapeHtml(w.image)}"
                        alt="${escapeHtml(w.title)}"
                        class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ${isOos ? 'grayscale-[35%]' : ''}"
                        referrerpolicy="no-referrer"
                        loading="lazy"
                      />
                      <div class="absolute inset-0 bg-[var(--theme-bg-40)] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--theme-surface)] border border-[var(--theme-accent-40)] text-[var(--theme-accent)] text-xs font-semibold backdrop-blur-md">
                          <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                          <span>বিস্তারিত স্পেক্স দেখুন</span>
                        </span>
                      </div>
                    </div>

                    <div class="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
                      <div class="space-y-2">
                        <div class="text-[11px] font-medium text-[var(--theme-text-muted)] flex items-center gap-1.5 tracking-wider">
                          <span class="text-[var(--theme-accent)] font-semibold">${escapeHtml(w.caseDiameter)}</span>
                          <span aria-hidden="true" class="text-[var(--theme-text-muted)]">·</span>
                          <span class="truncate">${escapeHtml(w.strapMaterial)}</span>
                        </div>
                        <h3 class="text-base sm:text-lg font-bold text-[var(--theme-text)] group-hover:text-[var(--theme-accent-hover)] transition-colors line-clamp-1 font-['Outfit',sans-serif]">
                          ${escapeHtml(w.title)}
                        </h3>
                        ${
                          descText
                            ? `<div class="bg-[var(--theme-bg-90)] p-2.5 rounded-xl border border-[var(--theme-border-subtle)]">
                                 <p class="text-xs text-[var(--theme-text-muted)] line-clamp-2 leading-relaxed">${escapeHtml(descText)}</p>
                               </div>`
                            : ''
                        }
                        <ul class="grid grid-cols-1 gap-1 pt-0.5 text-[11px] text-[var(--theme-text-muted)]">
                          ${highlights
                            .slice(0, 3)
                            .map(
                              (hl) => `
                              <li class="flex items-center gap-1.5 truncate">
                                <i data-lucide="check-circle-2" class="w-3 h-3 text-[var(--theme-accent)] shrink-0"></i>
                                <span class="truncate">${escapeHtml(hl)}</span>
                              </li>
                            `
                            )
                            .join('')}
                        </ul>
                      </div>

                      <div class="pt-2.5 border-t border-[var(--theme-border-subtle)] flex items-baseline justify-between gap-2">
                        <div>
                          <div class="flex flex-wrap items-baseline gap-2">
                            <span class="text-lg sm:text-xl font-extrabold text-[var(--theme-accent)] tabular-nums font-['Outfit',sans-serif]">
                              ${formatBDT(w.price)}
                            </span>
                            ${
                              w.originalPrice && w.originalPrice > w.price
                                ? `<span class="text-xs text-[var(--theme-text-muted)] line-through tabular-nums">${formatBDT(w.originalPrice)}</span>`
                                : ''
                            }
                            ${
                              discountPct > 0
                                ? `<span class="px-1.5 py-0.5 rounded bg-[#EF4444]/20 border border-[#EF4444]/45 text-[var(--theme-danger-text)] text-[10px] font-bold">-${discountPct}% OFF</span>`
                                : ''
                            }
                          </div>
                          <span class="text-[10px] text-[var(--theme-text-muted)] block mt-0.5">
                            ক্যাশ অন ডেলিভারি · দ্রুত হোম ডেলিভারি
                          </span>
                        </div>
                        ${
                          isOos
                            ? `<span class="text-[11px] font-bold text-[var(--theme-danger-text)] shrink-0">স্টক শেষ</span>`
                            : `<span class="text-[11px] text-[var(--theme-text-muted)] shrink-0">স্টক: <strong class="text-[var(--theme-text)]">${w.stockCount}</strong> টি</span>`
                        }
                      </div>

                      ${
                        isOos
                          ? `
                        <div class="pt-1">
                          <button
                            type="button"
                            disabled
                            class="w-full py-2.5 px-3 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-1.5 bg-rose-500/15 text-[var(--theme-danger-text)] border border-rose-500/35 cursor-not-allowed opacity-85"
                          >
                            <i data-lucide="x-circle" class="w-3.5 h-3.5 shrink-0"></i>
                            <span>স্টক শেষ / Out of Stock</span>
                          </button>
                        </div>
                      `
                          : `
                        <div class="grid grid-cols-2 gap-2 pt-1">
                          <button
                            type="button"
                            data-add-cart="${escapeHtml(w.id)}"
                            class="btn-champagne-gold w-full py-2.5 px-2 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95"
                          >
                            <i data-lucide="shopping-bag" class="w-3.5 h-3.5 shrink-0"></i>
                            <span class="truncate">কার্টে যোগ করুন</span>
                          </button>
                          <button
                            type="button"
                            data-direct-order="${escapeHtml(w.id)}"
                            class="w-full py-2.5 px-2 rounded-xl text-xs font-bold text-[var(--theme-accent)] bg-[var(--theme-bg)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] border border-[var(--theme-border-subtle)] hover:border-[var(--theme-accent)] tracking-wider transition-all duration-200 truncate"
                          >
                            এখনই অর্ডার করুন
                          </button>
                        </div>
                      `
                      }
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        `
            : `
          <div class="glass-panel py-20 text-center rounded-2xl p-8 max-w-md mx-auto">
            <p class="text-base font-semibold text-[var(--theme-text)]">কোনো ঘড়ি খুঁজে পাওয়া যায়নি</p>
            <p class="text-xs text-[var(--theme-text-muted)] mt-1">অনুগ্রহ করে অন্য কোনো শব্দ দিয়ে খুঁজুন বা ফিল্টার পরিবর্তন করুন।</p>
            <button
              type="button"
              id="catalog-reset-all"
              class="btn-champagne-gold mt-4 px-4 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-colors"
            >
              সব ঘড়ি প্রদর্শন করুন
            </button>
          </div>
        `
        }
      </section>
    `;

    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    root.querySelectorAll('[data-filter-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.getAttribute('data-filter-cat');
        updateNavActiveStyles();
        renderCatalog();
      });
    });

    document.getElementById('catalog-clear-search')?.addEventListener('click', clearAllSearch);
    document.getElementById('catalog-reset-all')?.addEventListener('click', () => {
      state.activeCategory = 'all';
      clearAllSearch();
    });

    root.querySelectorAll('[data-card-quickview]').forEach((card) => {
      card.addEventListener('click', () => {
        const watchId = card.getAttribute('data-card-quickview');
        const watch = state.watches.find((w) => w.id === watchId);
        if (watch) recordWatchTouch(watch);
        state.quickViewWatchId = watchId;
        state.quickViewQty = 1;
        state.quickViewAdded = false;
        renderQuickViewModal();
      });
    });

    root.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-wishlist-toggle');
        toggleWishlist(id);
      });
    });

    root.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-add-cart');
        const watch = state.watches.find((w) => w.id === id);
        if (watch && !isWatchOutOfStock(watch)) {
          recordWatchTouch(watch);
          addToCart(watch, 1);
          btn.className =
            'w-full py-2.5 px-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all bg-emerald-500 text-[var(--theme-accent-contrast)] shadow-[0_0_15px_rgba(16,185,129,0.5)]';
          btn.innerHTML = '<i data-lucide="check" class="w-3.5 h-3.5"></i><span>যোগ হয়েছে!</span>';
          refreshIcons();
          setTimeout(() => renderCatalog(), 1400);
        }
      });
    });

    root.querySelectorAll('[data-direct-order]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-direct-order');
        preselectOrderWatch(id);
      });
    });

    refreshIcons();
  }

  function clearAllSearch() {
    state.searchQuery = '';
    const dIn = document.getElementById('desktop-search-input');
    const mIn = document.getElementById('mobile-search-input');
    if (dIn) dIn.value = '';
    if (mIn) mIn.value = '';
    document.getElementById('desktop-clear-search')?.classList.add('hidden');
    document.getElementById('mobile-clear-search')?.classList.add('hidden');
    updateNavActiveStyles();
    renderCatalog();
  }

  function addToCart(watch, qty = 1) {
    const existing = state.cartItems.find((item) => item.watch.id === watch.id);
    if (existing) {
      existing.quantity += qty;
    } else {
      state.cartItems.push({ watch, quantity: qty });
    }
    saveState();
    updateHeaderCounts();
    showToast(`কার্টে যোগ করা হয়েছে: "${watch.title}"`);
  }

  function toggleWishlist(watchId) {
    const watch = state.watches.find((w) => w.id === watchId);
    if (!watch) return;
    if (state.wishlistIds.has(watchId)) {
      state.wishlistIds.delete(watchId);
      showToast(`উইশলিস্ট থেকে সরানো হয়েছে: "${watch.title}"`);
    } else {
      state.wishlistIds.add(watchId);
      showToast(`উইশলিস্টে যুক্ত করা হয়েছে: "${watch.title}" ❤️`);
    }
    saveState();
    updateHeaderCounts();
    renderCatalog();
    if (state.isWishlistOpen) renderWishlistDrawer();
    if (state.quickViewWatchId === watchId) renderQuickViewModal();
  }

  function preselectOrderWatch(watchId) {
    const w = state.watches.find((x) => x.id === watchId);
    if (w) recordWatchTouch(w);
    if (w && isWatchOutOfStock(w)) {
      showToast('দুঃখিত, এই ঘড়িটি বর্তমানে স্টক শেষ (Out of Stock)।');
      return;
    }
    state.orderWatchId = watchId;
    state.orderQuantity = 1;
    const select = document.getElementById('orderProductSelect');
    if (select && w) select.value = w.title;
    const qEl = document.getElementById('order-qty-val');
    if (qEl) qEl.textContent = '1';
    updateOrderPricingUI();
    document.getElementById('direct-order-section')?.scrollIntoView({ behavior: 'smooth' });
  }

  function renderQuickViewModal() {
    const root = document.getElementById('quick-view-root');
    if (!root) return;
    const watch = state.watches.find((w) => w.id === state.quickViewWatchId);
    if (!watch) {
      root.innerHTML = '';
      return;
    }
    const isWishlisted = state.wishlistIds.has(watch.id);
    const isOos = isWatchOutOfStock(watch);
    const stockLabel = getStockStatusBn(isOos ? 'Out of Stock' : watch.stockStatus);
    const discountPct = calculateDiscountPercent(watch.originalPrice, watch.price);
    const savingsAmount =
      watch.originalPrice && watch.originalPrice > watch.price ? watch.originalPrice - watch.price : 0;
    const highlights = getWatchHighlights(watch);
    const primaryDesc = watch.descriptionBn || watch.description || '';
    const secondaryDesc = watch.description && watch.description !== primaryDesc ? watch.description : '';

    root.innerHTML = `
      <div id="quick-view-backdrop" class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[var(--theme-backdrop)] backdrop-blur-md animate-fade-in">
        <div id="quick-view-card" class="glass-panel relative w-full max-w-3xl rounded-3xl overflow-hidden max-h-[90vh] flex flex-col">
          <button id="qv-close-btn" type="button" class="absolute top-4 right-4 z-20 p-2 rounded-xl bg-[var(--theme-surface-95)] hover:bg-[var(--theme-surface-elevated)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] border border-[var(--theme-border-subtle)] transition-colors" aria-label="বিস্তারিত বন্ধ করুন">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
          <div class="overflow-y-auto p-6 sm:p-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div class="space-y-4">
                <div class="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)]">
                  <img src="${escapeHtml(watch.image)}" alt="${escapeHtml(watch.title)}" class="w-full h-full object-cover object-center ${isOos ? 'grayscale-[35%]' : ''}" referrerpolicy="no-referrer" />
                  ${
                    discountPct > 0
                      ? `<div class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-gradient-to-r from-rose-600 to-orange-500 text-white text-xs font-extrabold shadow-lg border border-rose-300/40">
                           🔥 ${toBanglaDigits(discountPct)}% ছাড় · -${discountPct}% OFF
                         </div>`
                      : ''
                  }
                  <div class="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[var(--theme-bg-90)] border ${isOos ? 'border-rose-500/40 text-[var(--theme-danger-text)]' : 'border-[var(--theme-border-subtle)] text-[var(--theme-accent)]'} text-[11px] font-semibold">
                    ${isOos ? 'স্টক শেষ / Out of Stock' : `${stockLabel} (${watch.stockCount} টি অবশিষ্ট)`}
                  </div>
                </div>

                <div class="p-4 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-2.5">
                  <h4 class="text-xs font-bold text-[var(--theme-accent)] tracking-wider flex items-center gap-1.5">
                    <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                    <span>মূল বৈশিষ্ট্যসমূহ (Key Feature Highlights)</span>
                  </h4>
                  <ul class="space-y-2 text-xs text-[var(--theme-text)]">
                    ${highlights
                      .map(
                        (hl) => `
                      <li class="flex items-start gap-2">
                        <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0 mt-0.5"></i>
                        <span>${escapeHtml(hl)}</span>
                      </li>
                    `
                      )
                      .join('')}
                  </ul>
                </div>
              </div>

              <div class="space-y-4">
                <div>
                  <span class="text-[11px] font-bold text-[var(--theme-accent)] tracking-wider block mb-1">
                    ${escapeHtml(getStoreTitle())} · এক্সক্লুসিভ কালেকশন
                  </span>
                  <h2 class="text-xl sm:text-2xl font-extrabold text-[var(--theme-text)] font-['Outfit',sans-serif]">${escapeHtml(watch.title)}</h2>
                  <div class="flex flex-wrap items-baseline gap-2.5 mt-2">
                    <span class="text-2xl font-extrabold text-[var(--theme-accent)] tabular-nums font-['Outfit',sans-serif]">${formatBDT(watch.price)}</span>
                    ${watch.originalPrice && watch.originalPrice > watch.price ? `<span class="text-sm text-[var(--theme-text-muted)] line-through tabular-nums">${formatBDT(watch.originalPrice)}</span>` : ''}
                    ${
                      discountPct > 0
                        ? `<span class="px-2 py-0.5 rounded-md bg-rose-500/20 border border-rose-500/40 text-[var(--theme-danger-text)] text-xs font-bold">
                             -${discountPct}% OFF · সাশ্রয় ${formatBDT(savingsAmount)}
                           </span>`
                        : ''
                    }
                  </div>
                </div>
                ${primaryDesc ? `<p class="text-xs sm:text-sm text-[var(--theme-text)] leading-relaxed bg-[var(--theme-bg-90)] p-3 rounded-xl border border-[var(--theme-border-subtle)]">${escapeHtml(primaryDesc)}</p>` : ''}
                ${secondaryDesc ? `<p class="text-xs text-[var(--theme-text-muted)] leading-relaxed">${escapeHtml(secondaryDesc)}</p>` : ''}
                <div class="grid grid-cols-2 gap-2.5 pt-1">
                  <div class="p-2.5 rounded-xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)]">
                    <span class="text-[10px] text-[var(--theme-text-muted)] tracking-wider block">কেস সাইজ</span>
                    <span class="text-xs font-bold text-[var(--theme-text)] flex items-center gap-1.5 mt-0.5"><i data-lucide="gauge" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>${escapeHtml(watch.caseDiameter)}</span>
                  </div>
                  <div class="p-2.5 rounded-xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)]">
                    <span class="text-[10px] text-[var(--theme-text-muted)] tracking-wider block">ডায়াল গ্লাস</span>
                    <span class="text-xs font-bold text-[var(--theme-text)] flex items-center gap-1.5 mt-0.5"><i data-lucide="sparkles" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>${escapeHtml(watch.glass)}</span>
                  </div>
                  <div class="p-2.5 rounded-xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)]">
                    <span class="text-[10px] text-[var(--theme-text-muted)] tracking-wider block">মুভমেন্ট</span>
                    <span class="text-xs font-bold text-[var(--theme-text)] truncate block mt-0.5">${escapeHtml(watch.movement)}</span>
                  </div>
                  <div class="p-2.5 rounded-xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)]">
                    <span class="text-[10px] text-[var(--theme-text-muted)] tracking-wider block">ওয়াটার রেজিস্ট্যান্স</span>
                    <span class="text-xs font-bold text-[var(--theme-text)] flex items-center gap-1.5 mt-0.5"><i data-lucide="droplets" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>${escapeHtml(watch.waterResistance)}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2 text-xs text-[var(--theme-text-muted)] py-1">
                  <i data-lucide="shield-check" class="w-4 h-4 text-[var(--theme-accent)] shrink-0"></i>
                  <span>২ বছরের আন্তর্জাতিক অফিসিয়াল ডিজিটাল ওয়ারেন্টি অন্তর্ভুক্ত</span>
                </div>
                <div class="pt-2 space-y-3">
                  <div class="flex items-center gap-3">
                    <span class="text-xs text-[var(--theme-text-muted)]">পরিমাণ:</span>
                    <div class="flex items-center border border-[var(--theme-border-subtle)] rounded-xl overflow-hidden bg-[var(--theme-bg)]">
                      <button type="button" id="qv-qty-dec" ${isOos ? 'disabled' : ''} class="px-3 py-1.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-elevated)] transition-colors disabled:opacity-40" aria-label="পরিমাণ কমান">-</button>
                      <span class="px-3 py-1.5 text-xs font-bold text-[var(--theme-accent)] tabular-nums">${isOos ? 0 : state.quickViewQty}</span>
                      <button type="button" id="qv-qty-inc" ${isOos ? 'disabled' : ''} class="px-3 py-1.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-elevated)] transition-colors disabled:opacity-40" aria-label="পরিমাণ বাড়ান">+</button>
                    </div>
                    <button type="button" id="qv-wish-btn" class="ml-auto p-2.5 rounded-xl border transition-all ${isWishlisted ? 'bg-rose-500 text-white border-rose-500' : 'border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] hover:text-[var(--theme-danger-text)] hover:bg-[var(--theme-bg)]'}" aria-label="${isWishlisted ? 'উইশলিস্ট থেকে সরান' : 'উইশলিস্টে যোগ করুন'}">
                      <i data-lucide="heart" class="w-4 h-4 ${isWishlisted ? 'fill-current' : ''}"></i>
                    </button>
                  </div>
                  ${
                    isOos
                      ? `
                    <div class="pt-1">
                      <button type="button" disabled class="w-full py-3 px-4 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-2 bg-rose-500/15 text-[var(--theme-danger-text)] border border-rose-500/35 cursor-not-allowed">
                        <i data-lucide="x-circle" class="w-4 h-4"></i>
                        <span>স্টক শেষ / Out of Stock</span>
                      </button>
                    </div>
                  `
                      : `
                    <div class="grid grid-cols-2 gap-3 pt-1">
                      <button type="button" id="qv-add-cart" class="w-full py-3 px-4 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-2 transition-all ${state.quickViewAdded ? 'bg-emerald-500 text-[var(--theme-accent-contrast)]' : 'btn-champagne-gold'}">
                        ${state.quickViewAdded ? '<i data-lucide="check" class="w-4 h-4"></i><span>কার্টে যোগ হয়েছে</span>' : '<i data-lucide="shopping-bag" class="w-4 h-4"></i><span>কার্টে যোগ করুন</span>'}
                      </button>
                      <button type="button" id="qv-direct-order" class="w-full py-3 px-4 rounded-xl text-xs font-bold text-[var(--theme-accent)] bg-[var(--theme-bg)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] border border-[var(--theme-border-subtle)] hover:border-[var(--theme-accent)] tracking-wider transition-all duration-200">
                        সরাসরি অর্ডার করুন
                      </button>
                    </div>
                  `
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('quick-view-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'quick-view-backdrop') {
        state.quickViewWatchId = null;
        renderQuickViewModal();
      }
    });
    document.getElementById('qv-close-btn')?.addEventListener('click', () => {
      state.quickViewWatchId = null;
      renderQuickViewModal();
    });
    document.getElementById('qv-qty-dec')?.addEventListener('click', () => {
      if (isOos) return;
      state.quickViewQty = Math.max(1, state.quickViewQty - 1);
      renderQuickViewModal();
    });
    document.getElementById('qv-qty-inc')?.addEventListener('click', () => {
      if (isOos) return;
      state.quickViewQty = Math.min(watch.stockCount || 10, state.quickViewQty + 1);
      renderQuickViewModal();
    });
    document.getElementById('qv-wish-btn')?.addEventListener('click', () => toggleWishlist(watch.id));
    document.getElementById('qv-add-cart')?.addEventListener('click', () => {
      if (isOos) return;
      addToCart(watch, state.quickViewQty);
      state.quickViewAdded = true;
      renderQuickViewModal();
      setTimeout(() => {
        state.quickViewAdded = false;
        if (state.quickViewWatchId === watch.id) renderQuickViewModal();
      }, 1500);
    });
    document.getElementById('qv-direct-order')?.addEventListener('click', () => {
      if (isOos) return;
      state.quickViewWatchId = null;
      renderQuickViewModal();
      preselectOrderWatch(watch.id);
    });
    refreshIcons();
  }

  function renderCartDrawer() {
    const root = document.getElementById('cart-drawer-root');
    if (!root) return;
    if (!state.isCartOpen) {
      root.innerHTML = '';
      return;
    }

    const subtotal = calculateSubtotal(
      state.cartItems.map((c) => ({
        id: c.watch.id,
        title: c.watch.title,
        price: c.watch.price,
        quantity: c.quantity,
      }))
    );
    const discountInfo = state.cartAppliedCoupon
      ? calculateDiscount(subtotal, state.cartAppliedCoupon, state.cartAppliedPromoObj)
      : { discountAmount: 0, isValid: false, percentage: 0, label: '' };
    const shippingFee = state.cartItems.length > 0 ? calculateShipping(state.cartLocation) : 0;
    const grandTotal =
      state.cartItems.length > 0
        ? calculateGrandTotal(subtotal, discountInfo.discountAmount, shippingFee)
        : 0;
    const totalQty = state.cartItems.reduce((acc, c) => acc + c.quantity, 0);

    root.innerHTML = `
      <div class="fixed inset-0 z-[60] overflow-hidden bg-[var(--theme-backdrop)] backdrop-blur-sm transition-opacity">
        <div id="cart-backdrop" class="absolute inset-0"></div>
        <div class="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
          <div class="w-screen max-w-md bg-[var(--theme-surface)] backdrop-blur-xl border-l border-[var(--theme-border-subtle)] shadow-2xl flex flex-col justify-between">
            <div class="p-5 border-b border-[var(--theme-border-subtle)] flex items-center justify-between bg-[var(--theme-surface)]">
              <div class="flex items-center gap-2.5">
                <div class="p-2 rounded-xl bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] text-[var(--theme-accent)]">
                  <i data-lucide="shopping-bag" class="w-5 h-5"></i>
                </div>
                <div>
                  <h2 class="text-base font-bold text-[var(--theme-text)] tracking-wider font-['Noto_Sans_Bengali','Outfit',sans-serif]">শপিং ব্যাগ</h2>
                  <span class="text-xs text-[var(--theme-text-muted)]">${totalQty} টি নির্বাচিত লাক্সারি ঘড়ি</span>
                </div>
              </div>
              <button id="cart-close-btn" type="button" class="p-2 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] rounded-lg hover:bg-[var(--theme-surface-elevated)] transition-colors" aria-label="শপিং ব্যাগ বন্ধ করুন">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>

            <div class="flex-1 overflow-y-auto p-5 space-y-4">
              ${
                state.cartItems.length > 0
                  ? state.cartItems
                      .map(
                        ({ watch, quantity }) => `
                  <div class="flex gap-3.5 p-3 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] relative group">
                    <div class="w-20 h-20 rounded-xl overflow-hidden bg-[var(--theme-bg)] shrink-0 border border-[var(--theme-border-subtle)]">
                      <img src="${escapeHtml(watch.image)}" alt="${escapeHtml(watch.title)}" class="w-full h-full object-cover" referrerpolicy="no-referrer" />
                    </div>
                    <div class="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div class="flex items-start justify-between gap-2">
                          <h4 class="text-xs font-bold text-[var(--theme-text)] line-clamp-1">${escapeHtml(watch.title)}</h4>
                          <button type="button" data-cart-remove="${escapeHtml(watch.id)}" class="text-[var(--theme-text-muted)] hover:text-[var(--theme-danger-text)] p-0.5 transition-colors" aria-label="${escapeHtml(watch.title)} মুছুন">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                          </button>
                        </div>
                        <p class="text-[11px] text-[var(--theme-text-muted)] mt-0.5 truncate">${escapeHtml(watch.caseDiameter)} · ${escapeHtml(watch.strapMaterial)}</p>
                      </div>
                      <div class="flex items-center justify-between mt-2">
                        <span class="text-xs font-bold text-[var(--theme-accent)] tabular-nums">${formatBDT(watch.price * quantity)}</span>
                        <div class="flex items-center border border-[var(--theme-border-subtle)] rounded-lg overflow-hidden bg-[var(--theme-bg)]">
                          <button type="button" data-cart-dec="${escapeHtml(watch.id)}" class="px-2 py-0.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-elevated)] text-xs transition-colors" aria-label="পরিমাণ কমান"><i data-lucide="minus" class="w-3 h-3"></i></button>
                          <span class="px-2 text-xs font-semibold text-[var(--theme-text)] tabular-nums">${quantity}</span>
                          <button type="button" data-cart-inc="${escapeHtml(watch.id)}" class="px-2 py-0.5 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-elevated)] text-xs transition-colors" aria-label="পরিমাণ বাড়ান"><i data-lucide="plus" class="w-3 h-3"></i></button>
                        </div>
                      </div>
                    </div>
                  </div>
                `
                      )
                      .join('')
                  : `
                  <div class="py-16 text-center text-[var(--theme-text-muted)] space-y-3">
                    <i data-lucide="shopping-bag" class="w-12 h-12 text-[var(--theme-text-muted)] mx-auto"></i>
                    <p class="text-sm font-semibold text-[var(--theme-text)]">আপনার শপিং ব্যাগটি খালি</p>
                    <p class="text-xs text-[var(--theme-text-muted)]">আমাদের কালেকশন থেকে আপনার পছন্দের লাক্সারি ঘড়ি বেছে নিন।</p>
                    <button type="button" id="cart-browse-btn" class="btn-champagne-gold mt-3 px-4 py-2 rounded-xl text-xs font-bold tracking-wider">
                      ঘড়ি কালেকশন দেখুন
                    </button>
                  </div>
                `
              }
            </div>

            ${
              state.cartItems.length > 0
                ? `
              <div class="p-5 border-t border-[var(--theme-border-subtle)] bg-[var(--theme-surface)] space-y-4">
                <div>
                  <label class="text-[11px] font-semibold text-[var(--theme-text)] tracking-wider block mb-1.5">ডেলিভারি এলাকা</label>
                  <div class="grid grid-cols-2 gap-2 text-xs">
                    <button type="button" data-cart-loc="inside" class="py-2 px-3 rounded-xl border text-left flex flex-col transition-all ${state.cartLocation === 'inside' ? 'bg-[var(--theme-accent-15)] border-[var(--theme-accent)] text-[var(--theme-accent)] shadow-sm' : 'bg-[var(--theme-backdrop)] border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'}">
                      <span class="font-semibold">ঢাকা সিটির ভেতরে</span>
                      <span class="text-[10px] opacity-80">৳${toBanglaDigits(calculateShipping('inside'))} · ২৪ঘণ্টা এক্সপ্রেস</span>
                    </button>
                    <button type="button" data-cart-loc="outside" class="py-2 px-3 rounded-xl border text-left flex flex-col transition-all ${state.cartLocation === 'outside' ? 'bg-[var(--theme-accent-15)] border-[var(--theme-accent)] text-[var(--theme-accent)] shadow-sm' : 'bg-[var(--theme-backdrop)] border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'}">
                      <span class="font-semibold">ঢাকার বাইরে</span>
                      <span class="text-[10px] opacity-80">৳${toBanglaDigits(calculateShipping('outside'))} · সারা বাংলাদেশ</span>
                    </button>
                  </div>
                </div>

                <div class="space-y-2">
                  <div class="flex gap-2">
                    <div class="relative flex-1">
                      <i data-lucide="tag" class="w-3.5 h-3.5 text-[var(--theme-text-muted)] absolute left-3 top-2.5 pointer-events-none"></i>
                      <input
                        id="cart-coupon-input"
                        type="text"
                        placeholder="প্রমো কোড"
                        value="${escapeHtml(state.cartCouponInput)}"
                        class="w-full pl-8 pr-3 py-1.5 bg-[var(--theme-backdrop)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] uppercase font-mono"
                      />
                    </div>
                    ${
                      state.cartAppliedCoupon
                        ? `<button type="button" id="cart-remove-coupon" class="px-3 py-1.5 bg-rose-500/20 text-[var(--theme-danger-text)] hover:bg-rose-500/30 text-xs font-bold rounded-xl border border-rose-500/40 transition-colors">মুছুন</button>`
                        : `<button type="button" id="cart-apply-coupon" class="px-3.5 py-1.5 bg-[var(--theme-bg)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] text-[var(--theme-accent)] text-xs font-bold rounded-xl border border-[var(--theme-border-subtle)] transition-colors">প্রয়োগ করুন</button>`
                    }
                  </div>

                  ${
                    state.cartCouponFeedback
                      ? `<p class="text-[11px] font-medium flex items-center gap-1 ${state.cartCouponFeedback.type === 'success' ? 'text-[var(--theme-success-text)]' : 'text-[var(--theme-danger-text)]'}">
                           <i data-lucide="${state.cartCouponFeedback.type === 'success' ? 'check' : 'alert-circle'}" class="w-3 h-3 shrink-0"></i>
                           <span>${escapeHtml(state.cartCouponFeedback.message)}</span>
                         </p>`
                      : ''
                  }
                </div>

                <div class="space-y-1.5 text-xs text-[var(--theme-text-muted)] pt-2 border-t border-[var(--theme-border-subtle)]">
                  <div class="flex justify-between">
                    <span>সাবটোটাল</span>
                    <span class="text-[var(--theme-text)] font-medium tabular-nums">${formatBDT(subtotal)}</span>
                  </div>
                  ${
                    discountInfo.discountAmount > 0
                      ? `<div class="flex justify-between text-[var(--theme-success-text)]">
                           <span>প্রমো কোড ছাড় (${escapeHtml(state.cartAppliedCoupon)}${discountInfo.label ? ' · ' + escapeHtml(discountInfo.label) : ` - ${discountInfo.percentage}%`})</span>
                           <span class="font-medium tabular-nums">-${formatBDT(discountInfo.discountAmount)}</span>
                         </div>`
                      : ''
                  }
                  <div class="flex justify-between">
                    <span>ডেলিভারি চার্জ</span>
                    <span class="text-[var(--theme-text)] font-medium tabular-nums">${formatBDT(shippingFee)}</span>
                  </div>
                  <div class="flex justify-between text-sm font-bold text-[var(--theme-text)] pt-2 border-t border-[var(--theme-border-subtle)]">
                    <span class="text-[var(--theme-text)]">সর্বমোট মূল্য</span>
                    <span class="text-[var(--theme-accent)] font-['Outfit',sans-serif] text-base tabular-nums">${formatBDT(grandTotal)}</span>
                  </div>
                </div>

                <button type="button" id="cart-checkout-btn" class="btn-champagne-gold w-full py-3.5 px-4 font-bold rounded-xl text-xs tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95">
                  <span>ক্যাশ অন ডেলিভারিতে অর্ডার করুন</span>
                  <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </button>

                <div class="flex items-center justify-center gap-2 text-[10px] text-[var(--theme-text-muted)] text-center">
                  <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                  <span>অগ্রিম কোনো টাকা দিতে হবে না · প্যাকেট দেখে মূল্য দিন</span>
                </div>
              </div>
            `
                : ''
            }
          </div>
        </div>
      </div>
    `;

    const closeCart = () => {
      state.isCartOpen = false;
      renderCartDrawer();
    };
    document.getElementById('cart-backdrop')?.addEventListener('click', closeCart);
    document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
    document.getElementById('cart-browse-btn')?.addEventListener('click', closeCart);

    root.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cart-remove');
        state.cartItems = state.cartItems.filter((item) => item.watch.id !== id);
        saveState();
        updateHeaderCounts();
        renderCartDrawer();
      });
    });
    root.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cart-dec');
        const item = state.cartItems.find((c) => c.watch.id === id);
        if (item) {
          if (item.quantity <= 1) {
            state.cartItems = state.cartItems.filter((c) => c.watch.id !== id);
          } else {
            item.quantity -= 1;
          }
          saveState();
          updateHeaderCounts();
          renderCartDrawer();
        }
      });
    });
    root.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cart-inc');
        const item = state.cartItems.find((c) => c.watch.id === id);
        if (item) {
          const maxQty = Math.max(1, Number(item.watch?.stockCount) || 10);
          item.quantity = Math.min(maxQty, item.quantity + 1);
          saveState();
          updateHeaderCounts();
          renderCartDrawer();
        }
      });
    });

    root.querySelectorAll('[data-cart-loc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cartLocation = btn.getAttribute('data-cart-loc');
        renderCartDrawer();
      });
    });

    document.getElementById('cart-coupon-input')?.addEventListener('input', (e) => {
      state.cartCouponInput = e.target.value;
    });

    async function applyCartCoupon(code) {
      const targetCode = (code !== undefined ? code : state.cartCouponInput).trim().toUpperCase();
      if (!targetCode) {
        state.cartAppliedCoupon = '';
        state.cartAppliedPromoObj = null;
        state.cartCouponFeedback = null;
        renderCartDrawer();
        return;
      }

      let res = null;
      try {
        res = await AuraSupabase.validatePromoCode(targetCode, subtotal);
      } catch {
        const fallbackCheck = calculateDiscount(subtotal, targetCode);
        res = {
          isValid: fallbackCheck.isValid,
          reason: fallbackCheck.minOrderNotMet
            ? 'min_order'
            : fallbackCheck.limitReached
            ? 'limit_reached'
            : fallbackCheck.isValid
            ? 'ok'
            : 'not_found',
          code: targetCode,
          discountType: 'percent',
          discountValue: fallbackCheck.percentage,
          minOrderAmount: fallbackCheck.minOrderAmount || 0,
        };
      }

      if (res && res.isValid) {
        state.cartAppliedCoupon = res.code;
        state.cartAppliedPromoObj = res;
        state.cartCouponInput = res.code;
        const discLabel =
          res.discountType === 'fixed'
            ? `${formatBDT(res.discountValue)} ফ্ল্যাট ছাড়`
            : `${toBanglaDigits(res.discountValue)}% মূল্যছাড়`;
        state.cartCouponFeedback = {
          message: `প্রমো কোড '${res.code}' প্রয়োগ হয়েছে! ${discLabel} উপভোগ করুন।`,
          type: 'success',
        };
      } else {
        state.cartAppliedCoupon = '';
        state.cartAppliedPromoObj = null;
        let errMsg = 'প্রমো কোডটি সঠিক নয়।';
        if (res?.reason === 'min_order') {
          errMsg = `ন্যূনতম ${formatBDT(res.minOrderAmount || 0)} টাকার অর্ডারে এই কোডটি প্রযোজ্য।`;
        } else if (res?.reason === 'limit_reached') {
          errMsg = 'দুঃখিত, এই প্রমো কোডটির ব্যবহারের সীমা শেষ হয়ে গেছে।';
        } else if (res?.reason === 'inactive') {
          errMsg = 'এই প্রমো কোডটি বর্তমানে নিষ্ক্রিয় রয়েছে।';
        }
        state.cartCouponFeedback = {
          message: errMsg,
          type: 'error',
        };
      }
      renderCartDrawer();
    }

    document.getElementById('cart-apply-coupon')?.addEventListener('click', () => applyCartCoupon());
    document.getElementById('cart-remove-coupon')?.addEventListener('click', () => {
      state.cartAppliedCoupon = '';
      state.cartAppliedPromoObj = null;
      state.cartCouponInput = '';
      state.cartCouponFeedback = null;
      renderCartDrawer();
    });

    document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
      if (state.cartItems.length > 0) {
        state.orderWatchId = state.cartItems[0].watch.id;
        state.orderQuantity = state.cartItems[0].quantity;
        state.orderLocation = state.cartLocation;
        if (state.cartAppliedCoupon) {
          state.orderAppliedCoupon = state.cartAppliedCoupon;
          state.orderAppliedPromoObj = state.cartAppliedPromoObj
            ? { ...state.cartAppliedPromoObj }
            : null;
          state.orderCouponInput = state.cartAppliedCoupon;
          const check = calculateDiscount(
            state.cartItems[0].watch.price * state.cartItems[0].quantity,
            state.cartAppliedCoupon,
            state.orderAppliedPromoObj
          );
          if (check.isValid) {
            state.orderCouponFeedback = {
              message: `প্রমো কোড '${state.cartAppliedCoupon}' সফলভাবে প্রয়োগ হয়েছে! ${check.label || `${check.percentage}% মূল্যছাড়`} উপভোগ করুন।`,
              type: 'success',
            };
          }
        }
        recordWatchTouch(state.cartItems[0].watch);
        renderDirectOrderForm();
      }
      state.isCartOpen = false;
      renderCartDrawer();
      document.getElementById('direct-order-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    refreshIcons();
  }

  function renderWishlistDrawer() {
    const root = document.getElementById('wishlist-drawer-root');
    if (!root) return;
    if (!state.isWishlistOpen) {
      root.innerHTML = '';
      return;
    }

    const wishlisted = state.watches.filter((w) => state.wishlistIds.has(w.id));
    root.innerHTML = `
      <div class="fixed inset-0 z-[60] overflow-hidden bg-[var(--theme-backdrop)] backdrop-blur-sm transition-opacity">
        <div id="wish-backdrop" class="absolute inset-0"></div>
        <div class="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
          <div class="w-screen max-w-md bg-[var(--theme-surface)] backdrop-blur-xl border-l border-[var(--theme-border-subtle)] shadow-2xl flex flex-col justify-between">
            <div class="p-5 border-b border-[var(--theme-border-subtle)] flex items-center justify-between bg-[var(--theme-surface)]">
              <div class="flex items-center gap-2.5">
                <div class="p-2 rounded-xl bg-rose-500/10 border border-rose-400/20 text-[var(--theme-danger-text)]">
                  <i data-lucide="heart" class="w-5 h-5 fill-current"></i>
                </div>
                <div>
                  <h2 class="text-base font-bold text-[var(--theme-text)] tracking-wider font-['Noto_Sans_Bengali','Outfit',sans-serif]">উইশলিস্ট</h2>
                  <span class="text-xs text-[var(--theme-text-muted)]">${wishlisted.length} টি সংরক্ষিত পছন্দের ঘড়ি</span>
                </div>
              </div>
              <button id="wish-close-btn" type="button" class="p-2 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] rounded-lg hover:bg-[var(--theme-surface-elevated)] transition-colors" aria-label="উইশলিস্ট বন্ধ করুন">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>

            <div class="flex-1 overflow-y-auto p-5 space-y-4">
              ${
                wishlisted.length > 0
                  ? wishlisted
                      .map(
                        (watch) => `
                  <div class="flex gap-3.5 p-3 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] relative">
                    <div class="w-20 h-20 rounded-xl overflow-hidden bg-[var(--theme-bg)] shrink-0 border border-[var(--theme-border-subtle)]">
                      <img src="${escapeHtml(watch.image)}" alt="${escapeHtml(watch.title)}" class="w-full h-full object-cover" referrerpolicy="no-referrer" />
                    </div>
                    <div class="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div class="flex items-start justify-between gap-2">
                          <h4 class="text-xs font-bold text-[var(--theme-text)] line-clamp-1">${escapeHtml(watch.title)}</h4>
                          <button type="button" data-wish-remove="${escapeHtml(watch.id)}" class="text-[var(--theme-text-muted)] hover:text-[var(--theme-danger-text)] p-0.5" aria-label="${escapeHtml(watch.title)} উইশলিস্ট থেকে সরান">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                          </button>
                        </div>
                        <p class="text-[11px] text-[var(--theme-text-muted)] mt-0.5">${escapeHtml(watch.caseDiameter)} · ${escapeHtml(watch.glass)}</p>
                      </div>
                      <div class="flex items-center justify-between mt-2 pt-2 border-t border-[var(--theme-border-subtle)]">
                        <span class="text-xs font-bold text-[var(--theme-accent)] tabular-nums">${formatBDT(watch.price)}</span>
                        <button type="button" data-wish-move="${escapeHtml(watch.id)}" class="flex items-center gap-1.5 px-3 py-1 bg-[var(--theme-accent-20)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] text-[var(--theme-accent)] border border-[var(--theme-accent-40)] rounded-lg text-xs font-semibold tracking-wider transition-all">
                          <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
                          <span>কার্টে নিন</span>
                        </button>
                      </div>
                    </div>
                  </div>
                `
                      )
                      .join('')
                  : `
                  <div class="py-20 text-center text-[var(--theme-text-muted)] space-y-3">
                    <i data-lucide="heart" class="w-12 h-12 text-[var(--theme-text-muted)] mx-auto"></i>
                    <p class="text-sm font-semibold text-[var(--theme-text-muted)]">আপনার উইশলিস্ট খালি</p>
                    <p class="text-xs text-[var(--theme-text-muted)]">পছন্দের ঘড়ির হার্ট আইকনে ক্লিক করে এখানে সংরক্ষণ করে রাখুন।</p>
                  </div>
                `
              }
            </div>

            <div class="p-4 border-t border-[var(--theme-border-subtle)] bg-[var(--theme-surface)] text-center">
              <button id="wish-footer-close" type="button" class="w-full py-2.5 rounded-xl bg-[var(--theme-bg)] hover:bg-[var(--theme-surface-elevated)] border border-[var(--theme-border-subtle)] text-[var(--theme-text)] text-xs font-bold uppercase tracking-wider transition-colors">
                ঘড়ি কালেকশন দেখুন
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const closeWish = () => {
      state.isWishlistOpen = false;
      renderWishlistDrawer();
    };
    document.getElementById('wish-backdrop')?.addEventListener('click', closeWish);
    document.getElementById('wish-close-btn')?.addEventListener('click', closeWish);
    document.getElementById('wish-footer-close')?.addEventListener('click', closeWish);

    root.querySelectorAll('[data-wish-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.wishlistIds.delete(btn.getAttribute('data-wish-remove'));
        saveState();
        updateHeaderCounts();
        renderCatalog();
        renderWishlistDrawer();
      });
    });
    root.querySelectorAll('[data-wish-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-wish-move');
        const w = state.watches.find((x) => x.id === id);
        if (w) {
          addToCart(w, 1);
          state.wishlistIds.delete(id);
          saveState();
          updateHeaderCounts();
          renderCatalog();
          renderWishlistDrawer();
        }
      });
    });
    refreshIcons();
  }
  // ==========================================
  // 5. DIRECT WHATSAPP ORDER, CASH MEMO & PARCEL TRACKER
  // ==========================================
  function getOrderCalculation() {
    const selectedWatch =
      state.watches.find((w) => w.id === state.orderWatchId) || state.watches[0] || null;
    const itemPrice = selectedWatch ? selectedWatch.price : 0;
    const subtotal = itemPrice * state.orderQuantity;
    const discountInfo = state.orderAppliedCoupon
      ? calculateDiscount(subtotal, state.orderAppliedCoupon, state.orderAppliedPromoObj)
      : { discountAmount: 0, isValid: false, percentage: 0, label: '' };
    const shippingFee = calculateShipping(state.orderLocation);
    const grandTotal = calculateGrandTotal(subtotal, discountInfo.discountAmount, shippingFee);
    return { selectedWatch, subtotal, discountInfo, shippingFee, grandTotal };
  }

  function updateOrderPricingUI() {
    const summaryEl = document.getElementById('order-pricing-summary');
    if (!summaryEl) return;
    const { selectedWatch, subtotal, discountInfo, shippingFee, grandTotal } = getOrderCalculation();
    const previewOrder = state.orderSuccessOrder;
    const isSubmitting = Boolean(state.orderSubmitting);
    const isOos = isWatchOutOfStock(selectedWatch);

    summaryEl.innerHTML = `
      <h3 class="text-sm font-bold text-[var(--theme-text)] tracking-wider pb-3 border-b border-[var(--theme-border-subtle)] flex items-center justify-between gap-2">
        <span>মূল্য বিবরণী (Order Summary)</span>
        <span class="text-[11px] text-[var(--theme-accent)] font-mono bg-[var(--theme-accent-20)] px-2 py-0.5 rounded border border-[var(--theme-border-subtle)] shrink-0">
          ১০০% COD
        </span>
      </h3>

      ${
        selectedWatch
          ? `
        <div class="flex gap-3.5 items-center p-3 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)]">
          <div class="w-16 h-16 rounded-lg overflow-hidden bg-black shrink-0 border border-[var(--theme-border-subtle)]">
            <img src="${escapeHtml(selectedWatch.image)}" alt="${escapeHtml(selectedWatch.title)}" class="w-full h-full object-cover" referrerpolicy="no-referrer" />
          </div>
          <div class="min-w-0">
            <h4 class="text-xs font-bold text-[var(--theme-text)] truncate">${escapeHtml(selectedWatch.title)}</h4>
            <p class="text-[11px] text-[var(--theme-text-muted)] mt-0.5 truncate">${escapeHtml(selectedWatch.caseDiameter)} · ${escapeHtml(selectedWatch.movement)}</p>
            <span class="text-xs font-bold ${isOos ? 'text-[var(--theme-danger-text)]' : 'text-[var(--theme-accent)]'} mt-1 block tabular-nums">
              ${isOos ? 'স্টক শেষ / Out of Stock' : `${formatBDT(selectedWatch.price)} × ${state.orderQuantity}`}
            </span>
          </div>
        </div>
      `
          : ''
      }

      ${
        state.orderAppliedCoupon && discountInfo.discountAmount > 0
          ? `
        <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <i data-lucide="tag" class="w-4 h-4 text-[var(--theme-success-text)]"></i>
            <div>
              <span class="text-xs font-bold text-[var(--theme-text)] block">
                প্রমো কোড: <strong class="font-mono text-[var(--theme-success-text)]">${escapeHtml(state.orderAppliedCoupon)}</strong>
              </span>
              <span class="text-[10px] text-[var(--theme-success-text)]">${escapeHtml(discountInfo.label || `${discountInfo.percentage}% বিশেষ মূল্যছাড় প্রযোজ্য`)}</span>
            </div>
          </div>
          <span class="text-xs font-bold text-[var(--theme-success-text)] tabular-nums">-${formatBDT(discountInfo.discountAmount)}</span>
        </div>
      `
          : ''
      }

      <div class="space-y-2 text-xs text-[var(--theme-text-muted)] pt-2 border-t border-[var(--theme-border-subtle)]">
        <div class="flex justify-between">
          <span>ঘড়ির মূল্য (Subtotal · ${state.orderQuantity} টি)</span>
          <span class="text-[var(--theme-text)] font-semibold tabular-nums">${formatBDT(subtotal)}</span>
        </div>
        ${
          discountInfo.discountAmount > 0
            ? `<div class="flex justify-between text-[var(--theme-success-text)]">
                 <span>প্রমো কোড ছাড় (${escapeHtml(discountInfo.label || `${discountInfo.percentage}% Discount`)})</span>
                 <span class="font-semibold tabular-nums">-${formatBDT(discountInfo.discountAmount)}</span>
               </div>`
            : ''
        }
        <div class="flex justify-between">
          <span>ডেলিভারি চার্জ (Shipping · ${state.orderLocation === 'inside' ? 'সিটির ভেতরে' : 'সিটির বাইরে'})</span>
          <span class="text-[var(--theme-text)] font-semibold tabular-nums">${formatBDT(shippingFee)}</span>
        </div>
        <div class="pt-3 border-t border-[var(--theme-border-subtle)] flex justify-between items-baseline">
          <div>
            <span class="text-sm font-bold text-[var(--theme-text)] block">সর্বমোট প্রদেয় (Grand Total)</span>
            <span class="text-[10px] text-[var(--theme-text-muted)]">প্যাকেট দেখে ডেলিভারিম্যানকে দিন</span>
          </div>
          <span id="summaryTotal" class="text-2xl font-extrabold text-[var(--theme-accent)] font-['Outfit',sans-serif] tabular-nums">${formatBDT(grandTotal)}</span>
        </div>
      </div>

      <div class="space-y-2.5">
        <button
          id="confirm-order-btn"
          type="submit"
          ${isSubmitting || isOos ? 'disabled' : ''}
          class="${
            isOos
              ? 'w-full py-4 px-5 bg-rose-500/15 text-[var(--theme-danger-text)] border border-rose-500/40 font-extrabold rounded-xl text-sm tracking-wide flex items-center justify-center gap-2.5 cursor-not-allowed'
              : 'btn-champagne-gold w-full py-4 px-5 disabled:opacity-75 disabled:cursor-wait font-extrabold rounded-xl text-sm tracking-wide flex items-center justify-center gap-2.5 transition-all transform active:scale-95'
          }"
        >
          ${
            isOos
              ? `<i data-lucide="x-circle" class="w-5 h-5"></i>
                 <span>স্টক শেষ / Out of Stock</span>`
              : isSubmitting
              ? `<i data-lucide="loader-2" class="w-5 h-5 animate-spin"></i>
                 <span>অর্ডার প্রসেসিং হচ্ছে...</span>`
              : `<i data-lucide="check-circle-2" class="w-5 h-5"></i>
                 <span>অর্ডার নিশ্চিত করুন (Confirm Order)</span>`
          }
        </button>
      </div>

      <div id="live-invoice-preview" class="p-3.5 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] space-y-2 text-[11px]">
        <div class="flex items-center justify-between border-b border-[var(--theme-border-subtle)] pb-1.5">
          <span class="font-bold text-[var(--theme-accent)] flex items-center gap-1.5">
            <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
            <span>ডিজিটাল ক্যাশ মেমো প্রিভিউ (Invoice Preview)</span>
          </span>
          <span class="font-mono text-[10px] px-1.5 py-0.5 rounded ${
            previewOrder
              ? 'bg-emerald-500/20 text-[var(--theme-success-text)] border border-emerald-500/30'
              : 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border-subtle)]'
          }">
            ${previewOrder ? `#${escapeHtml(previewOrder.orderNumber)} · Saved` : 'Live Draft'}
          </span>
        </div>
        ${
          previewOrder
            ? `
          <div class="space-y-1 text-[var(--theme-text-muted)]">
            <div class="flex justify-between gap-2"><span class="text-[var(--theme-text-muted)]">Customer:</span><span class="text-[var(--theme-text)] font-semibold truncate">${escapeHtml(previewOrder.customerName)}</span></div>
            <div class="flex justify-between gap-2"><span class="text-[var(--theme-text-muted)]">Watch:</span><span class="text-[var(--theme-accent)] font-medium truncate">${escapeHtml(previewOrder.watchTitle)} (${previewOrder.quantity}x)</span></div>
            <div class="flex justify-between gap-2"><span class="text-[var(--theme-text-muted)]">Grand Total:</span><span class="text-[var(--theme-success-text)] font-bold tabular-nums">${formatBDT(previewOrder.grandTotal)}</span></div>
            <div class="flex justify-between gap-2"><span class="text-[var(--theme-text-muted)]">Warranty:</span><span class="font-mono text-[var(--theme-accent)]">${escapeHtml(previewOrder.warrantySerial)}</span></div>
            <button type="button" id="preview-open-memo-btn" class="w-full mt-1.5 py-1.5 rounded-lg bg-[var(--theme-accent-15)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] text-[var(--theme-accent)] font-bold border border-[var(--theme-border-subtle)] transition-colors">
              সম্পূর্ণ ক্যাশ মেমো দেখুন (Open Full Invoice)
            </button>
          </div>
        `
            : `
          <div class="space-y-1 text-[var(--theme-text-muted)]">
            <div class="flex justify-between gap-2"><span>গ্রাহক (Customer):</span><span id="preview-draft-name" class="text-[var(--theme-text)] truncate">${escapeHtml(state.orderCustomerName.trim() || 'নাম লিখুন...')}</span></div>
            <div class="flex justify-between gap-2"><span>মডেল (Watch):</span><span class="text-[var(--theme-accent)] truncate">${escapeHtml(selectedWatch ? selectedWatch.title : '-')}</span></div>
            <div class="flex justify-between gap-2"><span>ডেলিভারি + মোট (Total):</span><span class="text-[var(--theme-text)] font-bold tabular-nums">${formatBDT(shippingFee)} + ${formatBDT(subtotal - discountInfo.discountAmount)} = ${formatBDT(grandTotal)}</span></div>
          </div>
        `
        }
      </div>

      <div class="space-y-2 pt-2 border-t border-[var(--theme-border-subtle)] text-[11px] text-[var(--theme-text-muted)]">
        <div class="flex items-center gap-2">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0"></i>
          <span>তাৎক্ষণিক ক্লাউড সংরক্ষণ ও প্রিন্টযোগ্য ডিজিটাল ক্যাশ মেমো (Instant Cloud Confirmation)</span>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0"></i>
          <span>অফিসিয়াল হটলাইন ও হোয়াটসঅ্যাপ: ${escapeHtml(getHotlineDisplay())}</span>
        </div>
        <div class="flex items-center gap-2">
          <i data-lucide="mail" class="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0"></i>
          <span>অফিসিয়াল ইমেইল: <a href="mailto:${escapeHtml(getContactEmail())}" class="text-[var(--theme-accent)] hover:underline">${escapeHtml(getContactEmail())}</a></span>
        </div>
      </div>
    `;
    document.getElementById('preview-open-memo-btn')?.addEventListener('click', () => {
      if (state.orderSuccessOrder) {
        state.cashMemoOrder = state.orderSuccessOrder;
        state.cashMemoIsFreshSuccess = true;
        renderCashMemoModal();
      }
    });
    refreshIcons();
  }

  function renderDirectOrderForm() {
    const root = document.getElementById('direct-order-root');
    if (!root) return;
    if (!state.watches.find((w) => w.id === state.orderWatchId) && state.watches[0]) {
      state.orderWatchId = state.watches[0].id;
    }

    const successOrd = state.orderSuccessOrder;

    root.innerHTML = `
      <section id="direct-order-section" class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="glass-panel relative rounded-3xl overflow-hidden p-6 sm:p-10 lg:p-12 border-[var(--theme-border)] shadow-[var(--theme-hero-shadow)]">
          <div class="absolute top-0 right-0 w-80 h-80 bg-[var(--theme-accent-10)] rounded-full blur-[100px] pointer-events-none"></div>

          <div class="text-center max-w-3xl mx-auto mb-10">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] text-[var(--theme-accent)] text-xs font-semibold tracking-wider mb-2">
              <i data-lucide="shield-check" class="w-4 h-4 text-[var(--theme-accent)]"></i>
              <span>সরাসরি অন-সাইট ও হোয়াটসঅ্যাপ বুকিং (Direct Order & WhatsApp)</span>
            </div>
            <h2 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[var(--theme-text)] tracking-tight font-['Noto_Sans_Bengali','Outfit',sans-serif]">
              ক্যাশ অন ডেলিভারি অর্ডার ফরম (Order Checkout)
            </h2>
            <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-2">
              কোনো অগ্রিম পেমেন্ট বা পেজ রিডাইরেক্ট ছাড়াই সরাসরি ওয়েবসাইটে অর্ডার নিশ্চিত করুন, অথবা অফিসিয়াল হোয়াটসঅ্যাপে (
              <span class="text-[var(--theme-accent)] font-mono">${escapeHtml(getHotlineDisplay())}</span>
              ) অর্ডার পাঠান। প্যাকেট খুলে চেক করে মূল্য পরিশোধ করুন।
            </p>
          </div>

          ${
            successOrd
              ? `
            <div id="order-success-alert" role="status" class="mb-8 p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-[var(--theme-surface)] to-[var(--theme-accent-15)] border border-emerald-400/50 text-[var(--theme-text)] shadow-[0_0_30px_-8px_rgba(16,185,129,0.4)] max-w-4xl mx-auto">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div class="space-y-1.5">
                  <p class="text-sm sm:text-base font-bold text-[var(--theme-success-text)] leading-snug">
                    🎉 অভিনন্দন! আপনার অর্ডারটি সফলভাবে গৃহিত হয়েছে। আমাদের প্রতিনিধি দ্রুত আপনার সাথে যোগাযোগ করবেন।
                  </p>
                  <p class="text-xs text-[var(--theme-text-muted)]">
                    Order <strong class="font-mono text-[var(--theme-accent)]">#${escapeHtml(successOrd.orderNumber)}</strong> ·
                    ${escapeHtml(successOrd.watchTitle)} (${successOrd.quantity}x) ·
                    Shipping: <strong class="text-[var(--theme-text)]">${formatBDT(successOrd.shippingFee)}</strong> ·
                    Total: <strong class="text-[var(--theme-success-text)]">${formatBDT(successOrd.grandTotal)}</strong> ·
                    Serial: <strong class="font-mono text-[var(--theme-accent)]">${escapeHtml(successOrd.warrantySerial)}</strong>
                  </p>
                </div>
                <div class="flex flex-wrap items-center gap-2 shrink-0">
                  <button type="button" id="alert-open-memo-btn" class="px-3.5 py-2 rounded-xl bg-[var(--theme-accent)] hover:bg-[var(--theme-accent-hover)] text-[var(--theme-accent-contrast)] font-bold text-xs transition-colors">
                    ক্যাশ মেমো দেখুন (Cash Memo)
                  </button>
                  <a
                    href="${escapeHtml(buildWhatsAppOrderUrl(successOrd, state.watches.find((w) => w.id === successOrd.watchId)))}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-[var(--theme-success-text)] border border-emerald-400/40 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
                    <span>WhatsApp</span>
                  </a>
                  <button type="button" id="alert-dismiss-btn" class="p-2 rounded-xl text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-elevated)] transition-colors" aria-label="সফলতা বার্তা বন্ধ করুন">
                    <i data-lucide="x" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>
            </div>
          `
              : ''
          }

          <div id="order-form-error" class="${state.orderFormError ? '' : 'hidden '}mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-[var(--theme-danger-text)] text-xs flex items-center gap-2 max-w-xl mx-auto">
            <i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i>
            <span id="order-form-error-text">${escapeHtml(state.orderFormError)}</span>
          </div>

          <form id="direct-order-form" novalidate class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-7 space-y-5">
              <div>
                <label for="orderProductSelect" class="text-xs font-bold text-[var(--theme-text)] tracking-wider mb-2 flex items-center gap-1.5">
                  <i data-lucide="shopping-bag" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                  <span>১. ঘড়ির মডেল নির্বাচন করুন (Select Watch Model)</span>
                </label>
                <select id="orderProductSelect" class="w-full px-4 py-3 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-sm text-[var(--theme-text)] font-medium focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)] cursor-pointer">
                  ${state.watches
                    .map(
                      (w) => `
                    <option value="${escapeHtml(w.title)}" data-watch-id="${escapeHtml(w.id)}" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${w.id === state.orderWatchId ? 'selected' : ''}>
                      ${escapeHtml(w.title)} — ${formatBDT(w.price)} (${escapeHtml(w.caseDiameter)} | ${escapeHtml(w.strapMaterial)})${isWatchOutOfStock(w) ? ' [স্টক শেষ / Out of Stock]' : ''}
                    </option>
                  `
                    )
                    .join('')}
                </select>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="text-xs font-bold text-[var(--theme-text)] tracking-wider block mb-2">পরিমাণ (Quantity)</label>
                  <div class="flex items-center border border-[var(--theme-border-subtle)] rounded-xl overflow-hidden bg-[var(--theme-bg-90)] h-11">
                    <button type="button" id="order-qty-dec" class="px-4 py-2 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-elevated)] text-base font-bold transition-colors" aria-label="পরিমাণ কমান">-</button>
                    <span id="order-qty-val" class="flex-1 text-center font-bold text-[var(--theme-accent)] text-sm tabular-nums">${state.orderQuantity}</span>
                    <button type="button" id="order-qty-inc" class="px-4 py-2 text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-surface-elevated)] text-base font-bold transition-colors" aria-label="পরিমাণ বাড়ান">+</button>
                  </div>
                </div>

                <div>
                  <label for="orderLocationSelect" class="text-xs font-bold text-[var(--theme-text)] tracking-wider mb-2 flex items-center gap-1.5">
                    <i data-lucide="truck" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                    <span>২. ডেলিভারি এলাকা (Delivery Area)</span>
                  </label>
                  <select id="orderLocationSelect" class="w-full h-11 px-3.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs sm:text-sm text-[var(--theme-text)] font-medium focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)] cursor-pointer">
                    <option value="৳${calculateShipping('inside')} (Inside City)" data-loc="inside" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${state.orderLocation === 'inside' ? 'selected' : ''}>
                      সিটির ভেতরে — ৳${toBanglaDigits(calculateShipping('inside'))} (Inside City)
                    </option>
                    <option value="৳${calculateShipping('outside')} (Outside City)" data-loc="outside" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${state.orderLocation === 'outside' ? 'selected' : ''}>
                      সিটির বাইরে — ৳${toBanglaDigits(calculateShipping('outside'))} (Outside City)
                    </option>
                  </select>
                </div>
              </div>

              <!-- Promo Code Box -->
              <div class="p-4 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-3">
                <div class="flex items-center justify-between">
                  <label for="promo-code-input" class="text-xs font-bold text-[var(--theme-accent)] tracking-wider flex items-center gap-1.5">
                    <i data-lucide="tag" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                    <span>প্রমো কোড / ডিসকাউন্ট ভাউচার (Promo Code)</span>
                  </label>
                </div>
                <div class="flex gap-2">
                  <div class="relative flex-1">
                    <input
                      id="promo-code-input"
                      type="text"
                      placeholder="প্রমো কোড লিখুন"
                      value="${escapeHtml(state.orderCouponInput)}"
                      class="w-full px-3.5 py-2.5 bg-[var(--theme-backdrop)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] uppercase font-mono focus:outline-none focus:border-[var(--theme-accent)]"
                    />
                  </div>
                  <button
                    type="button"
                    id="order-promo-action-btn"
                    class="${
                      state.orderAppliedCoupon
                        ? 'px-4 py-2.5 bg-rose-500/20 hover:bg-rose-500/30 text-[var(--theme-danger-text)] border border-rose-500/40 rounded-xl text-xs font-bold tracking-wider transition-colors'
                        : 'btn-champagne-gold px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all'
                    }"
                  >
                    ${state.orderAppliedCoupon ? 'মুছে ফেলুন' : 'প্রয়োগ করুন'}
                  </button>
                </div>
                <div id="order-coupon-feedback">
                  ${
                    state.orderCouponFeedback
                      ? `<div class="p-2.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
                          state.orderCouponFeedback.type === 'success'
                            ? 'bg-emerald-500/15 border border-emerald-500/30 text-[var(--theme-success-text)]'
                            : 'bg-rose-500/15 border border-rose-500/30 text-[var(--theme-danger-text)]'
                        }">
                          <i data-lucide="${state.orderCouponFeedback.type === 'success' ? 'check' : 'alert-circle'}" class="w-4 h-4 shrink-0"></i>
                          <span>${escapeHtml(state.orderCouponFeedback.message)}</span>
                        </div>`
                      : ''
                  }
                </div>
              </div>

              <div class="space-y-4 pt-2">
                <div>
                  <label for="custName" class="text-xs font-bold text-[var(--theme-text)] tracking-wider mb-1.5 flex items-center gap-1.5">
                    <i data-lucide="user" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                    <span>গ্রাহকের পুরো নাম (Full Name)</span>
                  </label>
                  <input
                    id="custName"
                    type="text"
                    placeholder="যেমন: তানভীর চৌধুরী / Tanvir Chowdhury"
                    value="${escapeHtml(state.orderCustomerName)}"
                    required
                    class="w-full px-4 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)]"
                  />
                </div>

                <div>
                  <div class="flex items-center justify-between mb-1.5">
                    <label for="custPhone" class="text-xs font-bold text-[var(--theme-text)] tracking-wider flex items-center gap-1.5">
                      <i data-lucide="phone" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                      <span>১১ ডিজিটের মোবাইল নম্বর (Phone Number)</span>
                    </label>
                    <span class="text-[10px] text-[var(--theme-accent)] font-mono">যেমন: 01861321806</span>
                  </div>
                  <input
                    id="custPhone"
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value="${escapeHtml(state.orderPhoneNumber)}"
                    required
                    maxlength="11"
                    class="w-full px-4 py-2.5 bg-[var(--theme-bg-90)] border rounded-xl text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none font-mono ${
                      state.orderPhoneError ? 'border-rose-500 focus:border-rose-500' : 'border-[var(--theme-border-subtle)] focus:border-[var(--theme-accent)]'
                    }"
                  />
                  <p id="order-phone-error" class="${state.orderPhoneError ? '' : 'hidden '}text-[11px] text-[var(--theme-danger-text)] mt-1 flex items-center gap-1">
                    <i data-lucide="alert-circle" class="w-3 h-3"></i>
                    <span id="order-phone-error-text">${escapeHtml(state.orderPhoneError)}</span>
                  </p>
                </div>

                <div>
                  <label for="custAddress" class="text-xs font-bold text-[var(--theme-text)] tracking-wider mb-1.5 flex items-center gap-1.5">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                    <span>সম্পূর্ণ ডেলিভারি ঠিকানা (Full Delivery Address)</span>
                  </label>
                  <textarea
                    id="custAddress"
                    rows="2"
                    placeholder="বাসা/ফ্ল্যাট নং, রোড নং, এলাকা, থানা ও জেলা (House, Road, Area, Thana & District)"
                    required
                    class="w-full px-4 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)] resize-none"
                  >${escapeHtml(state.orderAddress)}</textarea>
                </div>

                <div>
                  <label for="customer-notes" class="text-xs font-medium text-[var(--theme-text-muted)] block mb-1">
                    বিশেষ নির্দেশনা / ডেলিভারি সময় (Delivery Notes - Optional)
                  </label>
                  <input
                    id="customer-notes"
                    type="text"
                    placeholder="যেমন: বিকেলে ৩টার পর ডেলিভারি দিলে ভালো হয় / Deliver after 3 PM"
                    value="${escapeHtml(state.orderNotes)}"
                    class="w-full px-4 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]"
                  />
                </div>
              </div>
            </div>

            <div class="lg:col-span-5">
              <div id="order-pricing-summary" class="bg-[var(--theme-surface)] border border-[var(--theme-border)] rounded-2xl p-6 space-y-5 sticky top-28 shadow-xl"></div>
            </div>
          </form>
        </div>
      </section>
    `;

    updateOrderPricingUI();

    document.getElementById('orderProductSelect')?.addEventListener('change', (e) => {
      const selectedOpt = e.target.selectedOptions?.[0];
      const watchId = selectedOpt?.getAttribute('data-watch-id');
      if (watchId) {
        state.orderWatchId = watchId;
      } else {
        const matched = state.watches.find((w) => w.title === e.target.value);
        if (matched) state.orderWatchId = matched.id;
      }
      const selectedW = state.watches.find((x) => x.id === state.orderWatchId);
      if (selectedW) {
        recordWatchTouch(selectedW);
        const maxQty = Math.max(1, Number(selectedW.stockCount) || 1);
        if (state.orderQuantity > maxQty) {
          state.orderQuantity = maxQty;
          const qEl = document.getElementById('order-qty-val');
          if (qEl) qEl.textContent = String(state.orderQuantity);
        }
      }
      updateOrderPricingUI();
    });

    document.getElementById('order-qty-dec')?.addEventListener('click', () => {
      state.orderQuantity = Math.max(1, state.orderQuantity - 1);
      const qEl = document.getElementById('order-qty-val');
      if (qEl) qEl.textContent = String(state.orderQuantity);
      updateOrderPricingUI();
    });

    document.getElementById('order-qty-inc')?.addEventListener('click', () => {
      const w = state.watches.find((x) => x.id === state.orderWatchId);
      state.orderQuantity = Math.min(Math.max(1, Number(w?.stockCount) || 10), state.orderQuantity + 1);
      const qEl = document.getElementById('order-qty-val');
      if (qEl) qEl.textContent = String(state.orderQuantity);
      updateOrderPricingUI();
    });

    document.getElementById('orderLocationSelect')?.addEventListener('change', (e) => {
      const selectedOpt = e.target.selectedOptions?.[0];
      const loc = selectedOpt?.getAttribute('data-loc');
      state.orderLocation = loc === 'outside' ? 'outside' : 'inside';
      updateOrderPricingUI();
    });

    document.getElementById('promo-code-input')?.addEventListener('input', (e) => {
      state.orderCouponInput = e.target.value;
    });

    document.getElementById('order-promo-action-btn')?.addEventListener('click', async () => {
      const btn = document.getElementById('order-promo-action-btn');
      const fb = document.getElementById('order-coupon-feedback');
      const input = document.getElementById('promo-code-input');

      if (state.orderAppliedCoupon) {
        state.orderAppliedCoupon = '';
        state.orderAppliedPromoObj = null;
        state.orderCouponInput = '';
        state.orderCouponFeedback = null;
        if (input) input.value = '';
        if (fb) fb.innerHTML = '';
        if (btn) {
          btn.textContent = 'প্রয়োগ করুন';
          btn.className =
            'btn-champagne-gold px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider transition-all';
        }
        updateOrderPricingUI();
        return;
      }

      const targetCode = state.orderCouponInput.trim().toUpperCase();
      if (!targetCode) return;

      const currentSub = getOrderCalculation().subtotal;
      let res = null;
      try {
        res = await AuraSupabase.validatePromoCode(targetCode, currentSub);
      } catch {
        const fallbackCheck = calculateDiscount(currentSub, targetCode);
        res = {
          isValid: fallbackCheck.isValid,
          reason: fallbackCheck.minOrderNotMet
            ? 'min_order'
            : fallbackCheck.limitReached
            ? 'limit_reached'
            : fallbackCheck.isValid
            ? 'ok'
            : 'not_found',
          code: targetCode,
          discountType: 'percent',
          discountValue: fallbackCheck.percentage,
          minOrderAmount: fallbackCheck.minOrderAmount || 0,
        };
      }

      if (res && res.isValid) {
        state.orderAppliedCoupon = res.code;
        state.orderAppliedPromoObj = res;
        state.orderCouponInput = res.code;
        if (input) input.value = res.code;
        const discLabel =
          res.discountType === 'fixed'
            ? `${formatBDT(res.discountValue)} ফ্ল্যাট ছাড়`
            : `${toBanglaDigits(res.discountValue)}% মূল্যছাড়`;
        state.orderCouponFeedback = {
          message: `প্রমো কোড '${res.code}' সফলভাবে প্রয়োগ হয়েছে! ${discLabel} উপভোগ করুন।`,
          type: 'success',
        };
        if (btn) {
          btn.textContent = 'মুছে ফেলুন';
          btn.className =
            'px-4 py-2.5 bg-rose-500/20 hover:bg-rose-500/30 text-[var(--theme-danger-text)] border border-rose-500/40 rounded-xl text-xs font-bold tracking-wider transition-colors';
        }
      } else {
        state.orderAppliedCoupon = '';
        state.orderAppliedPromoObj = null;
        let errMsg = 'দুঃখিত, প্রমো কোডটি সঠিক নয়।';
        if (res?.reason === 'min_order') {
          errMsg = `এই প্রমো কোডটি ব্যবহার করতে ন্যূনতম ${formatBDT(res.minOrderAmount || 0)} টাকার অর্ডার প্রয়োজন।`;
        } else if (res?.reason === 'limit_reached') {
          errMsg = 'দুঃখিত, এই প্রমো কোডটির ব্যবহারের সীমা শেষ হয়ে গেছে।';
        } else if (res?.reason === 'inactive') {
          errMsg = 'দুঃখিত, এই প্রমো কোডটি বর্তমানে নিষ্ক্রিয় রয়েছে।';
        }
        state.orderCouponFeedback = {
          message: errMsg,
          type: 'error',
        };
      }
      if (fb && state.orderCouponFeedback) {
        fb.innerHTML = `<div class="p-2.5 rounded-xl text-xs font-medium flex items-center gap-2 ${
          state.orderCouponFeedback.type === 'success'
            ? 'bg-emerald-500/15 border border-emerald-500/30 text-[var(--theme-success-text)]'
            : 'bg-rose-500/15 border border-rose-500/30 text-[var(--theme-danger-text)]'
        }"><i data-lucide="${
          state.orderCouponFeedback.type === 'success' ? 'check' : 'alert-circle'
        }" class="w-4 h-4 shrink-0"></i><span>${escapeHtml(state.orderCouponFeedback.message)}</span></div>`;
        refreshIcons();
      }
      updateOrderPricingUI();
    });

    document.getElementById('alert-open-memo-btn')?.addEventListener('click', () => {
      if (state.orderSuccessOrder) {
        state.cashMemoOrder = state.orderSuccessOrder;
        state.cashMemoIsFreshSuccess = true;
        renderCashMemoModal();
      }
    });
    document.getElementById('alert-dismiss-btn')?.addEventListener('click', () => {
      state.orderSuccessOrder = null;
      renderDirectOrderForm();
    });

    document.getElementById('custName')?.addEventListener('input', (e) => {
      state.orderCustomerName = e.target.value;
      const draftNameEl = document.getElementById('preview-draft-name');
      if (draftNameEl) draftNameEl.textContent = e.target.value.trim() || 'নাম লিখুন...';
    });
    document.getElementById('custPhone')?.addEventListener('input', (e) => {
      const val = e.target.value;
      state.orderPhoneNumber = val;
      const errWrap = document.getElementById('order-phone-error');
      const errText = document.getElementById('order-phone-error-text');
      if (val.length > 0 && !validatePhoneNumber(val)) {
        state.orderPhoneError = 'অনুগ্রহ করে সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 01861321806)';
        if (errText) errText.textContent = state.orderPhoneError;
        errWrap?.classList.remove('hidden');
      } else {
        state.orderPhoneError = '';
        errWrap?.classList.add('hidden');
      }
    });
    document.getElementById('custAddress')?.addEventListener('input', (e) => {
      state.orderAddress = e.target.value;
    });
    document.getElementById('customer-notes')?.addEventListener('input', (e) => {
      state.orderNotes = e.target.value;
    });

    function validateAndCreateOrderObject() {
      // Sync latest DOM input values cleanly
      const nameInput = document.getElementById('custName');
      const phoneInput = document.getElementById('custPhone');
      const addrInput = document.getElementById('custAddress');
      const notesInput = document.getElementById('customer-notes');
      if (nameInput) state.orderCustomerName = nameInput.value;
      if (phoneInput) state.orderPhoneNumber = phoneInput.value;
      if (addrInput) state.orderAddress = addrInput.value;
      if (notesInput) state.orderNotes = notesInput.value;

      state.orderFormError = '';
      const formErrEl = document.getElementById('order-form-error');
      const formErrTxt = document.getElementById('order-form-error-text');

      const setFormErr = (msg) => {
        state.orderFormError = msg;
        if (formErrTxt) formErrTxt.textContent = msg;
        formErrEl?.classList.remove('hidden');
        formErrEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return null;
      };

      if (!state.orderCustomerName.trim()) {
        return setFormErr('অনুগ্রহ করে আপনার পুরো নাম লিখুন। (Please enter your full name.)');
      }
      if (!validatePhoneNumber(state.orderPhoneNumber)) {
        state.orderPhoneError = '১১ ডিজিটের সঠিক মোবাইল নম্বর প্রয়োজন (যেমন: 01861321806)।';
        const errTextEl = document.getElementById('order-phone-error-text');
        if (errTextEl) errTextEl.textContent = state.orderPhoneError;
        document.getElementById('order-phone-error')?.classList.remove('hidden');
        return setFormErr('অনুগ্রহ করে ১১ ডিজিটের সঠিক মোবাইল নম্বর দিন। (Please enter a valid 11-digit mobile number.)');
      }
      if (!state.orderAddress.trim() || state.orderAddress.trim().length < 8) {
        return setFormErr('অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা প্রদান করুন (বাসা নং, রোড নং, এলাকা, থানা ও জেলা)।');
      }

      const { selectedWatch, subtotal, discountInfo, shippingFee, grandTotal } = getOrderCalculation();
      if (!selectedWatch) {
        return setFormErr('অনুগ্রহ করে একটি ঘড়ি নির্বাচন করুন। (Please select a watch.)');
      }
      if (isWatchOutOfStock(selectedWatch)) {
        return setFormErr('দুঃখিত, নির্বাচিত ঘড়িটির স্টক শেষ (Out of Stock)। অনুগ্রহ করে অন্য ঘড়ি নির্বাচন করুন।');
      }
      const orderQty = Math.max(1, Math.round(Number(state.orderQuantity) || 1));
      if ((Number(selectedWatch.stockCount) || 0) < orderQty) {
        return setFormErr(`দুঃখিত, বর্তমানে এই ঘড়ির মাত্র ${selectedWatch.stockCount} টি স্টকে রয়েছে।`);
      }

      formErrEl?.classList.add('hidden');
      const orderIdNum = Math.floor(1000 + Math.random() * 9000);
      const orderNumber = `ATS-${orderIdNum}`;
      const uniqueOrderId =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `ord-${Date.now()}-${orderIdNum}`;
      const warrantySerial = generateWarrantySerial(orderIdNum);
      const currentDate = new Date().toISOString().replace('T', ' ').slice(0, 16);
      const normalizedPhone = normalizePhoneNumber(state.orderPhoneNumber);

      const newOrder = {
        id: uniqueOrderId,
        orderNumber,
        customerName: state.orderCustomerName.trim(),
        phone: normalizedPhone,
        address: state.orderAddress.trim(),
        watchTitle: selectedWatch.title,
        watchId: selectedWatch.id,
        quantity: orderQty,
        location: state.orderLocation,
        shippingFee,
        subtotal,
        discount: discountInfo.discountAmount,
        couponCode: state.orderAppliedCoupon || undefined,
        grandTotal,
        paymentMethod: 'ক্যাশ অন ডেলিভারি (COD)',
        orderDate: currentDate,
        warrantySerial,
        status: 'Order Placed',
        stockDeducted: false,
        notes: state.orderNotes.trim(),
      };

      const orderData = {
        name: document.getElementById('custName')?.value || newOrder.customerName,
        phone: normalizedPhone,
        address: document.getElementById('custAddress')?.value || newOrder.address,
        product: document.getElementById('orderProductSelect')?.value || newOrder.watchTitle,
        shipping: document.getElementById('orderLocationSelect')?.value || state.orderLocation,
        total: document.getElementById('summaryTotal')?.innerText || String(grandTotal),
      };

      return { newOrder, selectedWatch, orderData };
    }

    function clearOrderFormFields() {
      state.orderCustomerName = '';
      state.orderPhoneNumber = '';
      state.orderAddress = '';
      state.orderNotes = '';
      state.orderQuantity = 1;
      state.orderCouponInput = '';
      state.orderAppliedCoupon = '';
      state.orderAppliedPromoObj = null;
      state.cartAppliedCoupon = '';
      state.cartAppliedPromoObj = null;
      state.cartCouponInput = '';
      state.cartCouponFeedback = null;
      state.orderCouponFeedback = null;
      state.orderPhoneError = '';
      state.orderFormError = '';
    }

    document.getElementById('direct-order-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.orderSubmitting) return;

      const prepared = validateAndCreateOrderObject();
      if (!prepared) return;

      const { newOrder, orderData } = prepared;
      newOrder.isFullReceipt = true;
      state.orderSubmitting = true;
      updateOrderPricingUI();

      try {
        // Re-validate applied promo against Supabase limits & minimum order before final submission
        if (newOrder.couponCode) {
          const recheck = await AuraSupabase.validatePromoCode(newOrder.couponCode, newOrder.subtotal);
          if (!recheck || !recheck.isValid) {
            state.orderAppliedCoupon = '';
            state.orderAppliedPromoObj = null;
            state.orderSubmitting = false;
            state.orderFormError =
              recheck?.reason === 'min_order'
                ? `প্রমো কোড '${newOrder.couponCode}' ব্যবহারের জন্য ন্যূনতম ${formatBDT(recheck.minOrderAmount || 0)} টাকার অর্ডার প্রয়োজন।`
                : 'প্রযোজ্য প্রমো কোডটির মেয়াদ বা সীমা শেষ হয়ে গেছে। অনুগ্রহ করে কোডটি মুছে আবার চেষ্টা করুন।';
            renderDirectOrderForm();
            return;
          }
          newOrder.discount = recheck.discountAmount;
          newOrder.grandTotal = calculateGrandTotal(newOrder.subtotal, recheck.discountAmount, newOrder.shippingFee);
        }

        // Atomically deduct product stock via Supabase RPC
        const stockRes = await AuraSupabase.decrementProductStock(newOrder.watchId, newOrder.quantity);
        if (stockRes) {
          newOrder.stockDeducted = true;
          const targetWatch = state.watches.find((w) => w.id === stockRes.id);
          if (targetWatch) {
            targetWatch.stockCount = stockRes.stockCount;
            targetWatch.stockStatus = stockRes.stockStatus;
          }
        }

        const created = await AuraSupabase.createOrder(newOrder);
        if (created?.orderNumber) {
          newOrder.orderNumber = created.orderNumber;
        }

        if (newOrder.couponCode) {
          AuraSupabase.incrementPromoUsage(newOrder.couponCode)
            .then((nextUsed) => {
              const p = state.promoCodes.find(
                (x) => String(x.code || '').toUpperCase() === String(newOrder.couponCode || '').toUpperCase()
              );
              if (p && nextUsed > 0) p.usedCount = nextUsed;
            })
            .catch(() => {});
        }

        // Keep optional Google Sheet webhook backup without blocking cloud checkout
        submitOrderToGoogleSheet(orderData).catch(() => {});

        state.sessionOrders.unshift(newOrder);
        if (state.adminAuthenticated) {
          state.orders.unshift(newOrder);
          state.adminSeenOrderIds.add(newOrder.id);
        }
        state.cartItems = [];
        state.trackerFoundOrder = newOrder;
        state.orderSuccessOrder = newOrder;
        state.cashMemoOrder = newOrder;
        state.cashMemoIsFreshSuccess = true;
        state.orderSubmitting = false;
        clearOrderFormFields();

        saveState();
        updateHeaderCounts();
        renderCatalog();
        renderDirectOrderForm();
        renderCashMemoModal();
        renderParcelTracker();
        if (state.isAdminOpen && state.adminAuthenticated) renderAdminModal();
        showToast(`🎉 অভিনন্দন! আপনার অর্ডারটি সফলভাবে গৃহিত হয়েছে। ইনভয়েস #${newOrder.orderNumber}`);
      } catch (err) {
        console.error(
          'Checkout submission failed:',
          err?.message || err,
          err?.details || '',
          err
        );
        state.orderSubmitting = false;
        updateOrderPricingUI();
        const isPermissionErr =
          err?.code === '42501' ||
          String(err?.message || '').toLowerCase().includes('permission denied');
        state.orderFormError = isPermissionErr
          ? 'অর্ডার ডাটাবেস পারমিশন ত্রুটির কারণে সংরক্ষণ করা যায়নি। অনুগ্রহ করে অ্যাডমিনের সাথে যোগাযোগ করুন।'
          : 'দুঃখিত! অর্ডার সংরক্ষণে সমস্যা হয়েছে। অনুগ্রহ করে ইন্টারনেট সংযোগ ও তথ্য চেক করে আবার চেষ্টা করুন।';
        const formErrEl = document.getElementById('order-form-error');
        const formErrTxt = document.getElementById('order-form-error-text');
        if (formErrTxt) formErrTxt.textContent = state.orderFormError;
        formErrEl?.classList.remove('hidden');
        showToast(state.orderFormError);
      }
    });

    refreshIcons();
  }

  const TRACKER_STEPS = [
    { title: 'অর্ডার গৃহীত', titleEn: 'Order Placed', icon: 'clock' },
    { title: 'ভেরিফাইড', titleEn: 'Verified', icon: 'check-circle-2' },
    { title: 'প্যাকেজিং সম্পন্ন', titleEn: 'Packed', icon: 'package' },
    { title: 'ডেলিভারিতে বের হয়েছে', titleEn: 'Out for Delivery', icon: 'truck' },
    { title: 'সফলভাবে ডেলিভার্ড', titleEn: 'Delivered', icon: 'shield-check' },
  ];

  function renderCashMemoModal() {
    const root = document.getElementById('cash-memo-root');
    if (!root) return;
    const order = state.cashMemoOrder;
    if (!order) {
      root.innerHTML = '';
      return;
    }

    const normalizedOrderStatus = String(order.status || '').trim().toLowerCase();
    const currentIdx = TRACKER_STEPS.findIndex(
      (s) =>
        s.titleEn.toLowerCase() === normalizedOrderStatus ||
        s.title === String(order.status || '').trim()
    );
    const activeIndex = currentIdx >= 0 ? currentIdx : 0;

    root.innerHTML = `
      <div id="cash-memo-backdrop" class="fixed inset-0 z-[60] flex items-start justify-center p-4 bg-[var(--theme-backdrop)] backdrop-blur-md overflow-y-auto">
        <div class="glass-panel relative w-full max-w-2xl rounded-3xl shadow-2xl my-auto overflow-hidden">
          <div class="p-4 sm:p-5 border-b border-[var(--theme-border-subtle)] bg-[var(--theme-surface)] flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i data-lucide="shield-check" class="w-5 h-5 text-[var(--theme-accent)]"></i>
              <span class="text-xs sm:text-sm font-bold text-[var(--theme-text)] tracking-wide">
                ডিজিটাল ক্যাশ মেমো ও ২ বছর ওয়ারেন্টি সার্টিফিকেট (Digital Cash Memo)
              </span>
            </div>
            <div class="flex items-center gap-2">
              <button id="memo-print-btn" type="button" class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--theme-bg-90)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] text-[var(--theme-accent)] text-xs font-semibold border border-[var(--theme-border-subtle)] transition-colors" aria-label="মেমো প্রিন্ট করুন">
                <i data-lucide="printer" class="w-4 h-4"></i>
                <span class="hidden sm:inline">প্রিন্ট মেমো</span>
              </button>
              <button id="memo-close-top" type="button" class="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)] transition-colors" aria-label="মোডাল বন্ধ করুন">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>
          </div>

          ${
            state.cashMemoIsFreshSuccess
              ? `
            <div id="cash-memo-success-banner" class="mx-6 mt-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-[var(--theme-surface)] to-[var(--theme-accent-15)] border border-emerald-400/50 text-[var(--theme-text)] shadow-lg">
              <p class="text-xs sm:text-sm font-bold text-[var(--theme-success-text)] leading-relaxed">
                🎉 অভিনন্দন! আপনার অর্ডারটি সফলভাবে গৃহিত হয়েছে। আমাদের প্রতিনিধি দ্রুত আপনার সাথে যোগাযোগ করবেন।
              </p>
              <p class="text-[11px] text-[var(--theme-text-muted)] mt-1">
                Order Saved Directly · Digital Invoice #${escapeHtml(order.orderNumber)} Generated Successfully
              </p>
            </div>
          `
              : ''
          }

          <div id="printable-memo" class="p-6 sm:p-8 space-y-6">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-[var(--theme-border-subtle)]">
              <div>
                <div class="flex items-center gap-2 text-[var(--theme-text)] font-['Outfit',sans-serif] text-xl font-extrabold uppercase">
                  ${renderStoreBrandHtml(getStoreTitle())}
                </div>
                <p class="text-[11px] text-[var(--theme-text-muted)] mt-0.5">অরা টাইমপিস স্টুডিও · লাক্সারি হরোলজি অ্যাটেলিয়ার, ঢাকা, বাংলাদেশ</p>
                <p class="text-[11px] text-[var(--theme-text-muted)]">অফিসিয়াল হটলাইন ও হোয়াটসঅ্যাপ: <span class="text-[var(--theme-accent)] font-mono">${escapeHtml(getHotlineDisplay())}</span></p>
                <p class="text-[11px] text-[var(--theme-text-muted)]">অফিসিয়াল ইমেইল: <span class="text-[var(--theme-accent)] font-mono">${escapeHtml(getContactEmail())}</span></p>
              </div>
              <div class="text-left sm:text-right">
                <span class="px-2.5 py-1 rounded-md bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border-subtle)] text-xs font-mono font-bold tracking-wider inline-block">
                  ইনভয়েস #${escapeHtml(order.orderNumber)}
                </span>
                <p class="text-[11px] text-[var(--theme-text-muted)] mt-1">তারিখ: <strong class="text-[var(--theme-text)]">${escapeHtml(order.orderDate)}</strong></p>
                <p class="text-[11px] text-[var(--theme-text-muted)]">স্ট্যাটাস: <strong class="text-[var(--theme-success-text)]">${escapeHtml(getStatusBn(order.status))}</strong></p>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[var(--theme-bg-90)] p-4 rounded-2xl border border-[var(--theme-border-subtle)]">
              <div>
                <span class="text-[11px] text-[var(--theme-text-muted)] font-semibold block mb-1">গ্রাহকের নাম ও ঠিকানা:</span>
                <p class="text-sm font-bold text-[var(--theme-text)]">${escapeHtml(order.customerName)}</p>
                <p class="text-[var(--theme-accent)] font-mono mt-0.5">${escapeHtml(order.phone)}</p>
                <p class="text-[var(--theme-text)] mt-1 leading-relaxed">${escapeHtml(order.address)}</p>
              </div>
              <div class="sm:text-right flex flex-col justify-between">
                <div>
                  <span class="text-[11px] text-[var(--theme-text-muted)] font-semibold block mb-1">পেমেন্ট পদ্ধতি:</span>
                  <p class="text-xs font-bold text-[var(--theme-success-text)]">${escapeHtml(order.paymentMethod)}</p>
                  <p class="text-[11px] text-[var(--theme-text-muted)] mt-0.5">
                    এলাকা: ${order.location === 'inside' ? 'ঢাকা সিটির ভেতরে (২৪ঘণ্টা এক্সপ্রেস)' : 'ঢাকার বাইরে সারা বাংলাদেশ (কুরিয়ার COD)'}
                  </p>
                </div>
                ${order.notes ? `<div class="mt-2 text-[var(--theme-text-muted)] text-[11px]">নির্দেশনা: "${escapeHtml(order.notes)}"</div>` : ''}
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead>
                  <tr class="border-b border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] text-[11px]">
                    <th class="py-2.5 font-bold">ঘড়ির বিবরণ</th>
                    <th class="py-2.5 text-center font-bold">পরিমাণ</th>
                    <th class="py-2.5 text-right font-bold">একক মূল্য</th>
                    <th class="py-2.5 text-right font-bold">মোট টাকা</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[var(--theme-border-subtle)] text-[var(--theme-text)]">
                  <tr>
                    <td class="py-3 pr-2">
                      <p class="font-bold text-[var(--theme-text)] text-xs">${escapeHtml(order.watchTitle)}</p>
                      <p class="text-[10px] text-[var(--theme-text-muted)]">অরিজিনাল লাক্সারি ভেলভেট বক্স ও ক্লিনিং কিট সহ</p>
                    </td>
                    <td class="py-3 text-center tabular-nums">${order.quantity}</td>
                    <td class="py-3 text-right tabular-nums">${formatBDT(order.subtotal / Math.max(1, order.quantity))}</td>
                    <td class="py-3 text-right font-bold text-[var(--theme-text)] tabular-nums">${formatBDT(order.subtotal)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="flex justify-end pt-2">
              <div class="w-72 space-y-1.5 text-xs">
                <div class="flex justify-between text-[var(--theme-text-muted)]">
                  <span>ঘড়ির মূল্য</span>
                  <span class="text-[var(--theme-text)] tabular-nums">${formatBDT(order.subtotal)}</span>
                </div>
                ${
                  order.discount > 0
                    ? `<div class="flex justify-between text-[var(--theme-success-text)] font-semibold">
                         <span class="flex items-center gap-1"><i data-lucide="tag" class="w-3 h-3"></i><span>প্রমো কোড ছাড় ${order.couponCode ? `(${escapeHtml(order.couponCode)})` : ''}</span></span>
                         <span class="tabular-nums">-${formatBDT(order.discount)}</span>
                       </div>`
                    : ''
                }
                <div class="flex justify-between text-[var(--theme-text-muted)]">
                  <span>ডেলিভারি চার্জ</span>
                  <span class="text-[var(--theme-text)] tabular-nums">${formatBDT(order.shippingFee)}</span>
                </div>
                <div class="flex justify-between text-sm font-bold text-[var(--theme-text)] pt-2 border-t border-[var(--theme-border-subtle)]">
                  <span class="text-[var(--theme-accent)]">সর্বমোট প্রদেয় টাকা (COD)</span>
                  <span class="text-[var(--theme-accent)] font-['Outfit',sans-serif] text-base tabular-nums">${formatBDT(order.grandTotal)}</span>
                </div>
              </div>
            </div>

            <div class="relative rounded-2xl p-5 bg-[var(--theme-surface)] border border-[var(--theme-border)] shadow-[var(--theme-card-shadow)] space-y-3">
              <div class="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)]">
                <div class="flex items-center gap-2">
                  <i data-lucide="shield-check" class="w-5 h-5 text-[var(--theme-accent)]"></i>
                  <span class="text-xs font-bold text-[var(--theme-text)] tracking-wide">অফিসিয়াল ২ বছর আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি কার্ড</span>
                </div>
                <span class="text-[10px] text-[var(--theme-success-text)] font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">সক্রিয় ও রেজিস্টার্ড</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div class="sm:col-span-9 space-y-1 text-xs">
                  <div class="flex items-center gap-2">
                    <span class="text-[var(--theme-text-muted)] text-[11px]">রেজিস্টার্ড সিরিয়াল:</span>
                    <span class="font-mono text-[var(--theme-accent)] font-bold text-xs sm:text-sm bg-[var(--theme-bg)] px-2.5 py-1 rounded-md border border-[var(--theme-border-subtle)]">${escapeHtml(order.warrantySerial)}</span>
                    <button id="memo-copy-serial" type="button" class="p-1 rounded text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]" aria-label="সিরিয়াল কপি করুন" title="ওয়ারেন্টি সিরিয়াল কপি করুন">
                      <i data-lucide="${state.serialCopied ? 'check' : 'copy'}" class="w-3.5 h-3.5 ${state.serialCopied ? 'text-[var(--theme-success-text)]' : ''}"></i>
                    </button>
                  </div>
                  <p class="text-[11px] text-[var(--theme-text)] pt-1">
                    ক্রয়ের তারিখ থেকে ২৪ মাস পর্যন্ত কার্যকর। স্বয়ংক্রিয় মেকানিক্যাল/কোয়ার্টজ মুভমেন্ট সার্ভিসিং, ব্যালেন্স হুইল টিউনিং ও সার্টিফাইড যন্ত্রাংশ প্রতিস্থাপন সম্পূর্ণ বিনামূল্যে প্রদান করা হয়।
                  </p>
                  <p class="text-[10px] text-[var(--theme-text-muted)]">ওয়ারেন্টি সাপোর্ট হটলাইন: ${escapeHtml(getHotlineDisplay())} · ${escapeHtml(getContactEmail())}</p>
                </div>
                <div class="sm:col-span-3 flex flex-col items-center justify-center p-2 rounded-xl bg-[var(--theme-backdrop)] border border-[var(--theme-border-subtle)] text-center">
                  <i data-lucide="qr-code" class="w-10 h-10 text-[var(--theme-accent)]"></i>
                  <span class="text-[10px] text-[var(--theme-text-muted)] mt-1">যাচাই করতে স্ক্যান করুন</span>
                </div>
              </div>
            </div>

            <div class="space-y-3 pt-2">
              <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wide flex items-center gap-2">
                <i data-lucide="truck" class="w-4 h-4 text-[var(--theme-accent)]"></i>
                <span>রিয়েল-টাইম পার্সেল ট্র্যাকিং</span>
              </h4>
              <div class="grid grid-cols-5 gap-1 pt-2">
                ${TRACKER_STEPS.map((step, idx) => {
                  const isCompleted = idx < activeIndex;
                  const isCurrent = idx === activeIndex;
                  return `
                    <div class="flex flex-col items-center text-center">
                      <div class="w-8 h-8 rounded-full flex items-center justify-center mb-1.5 transition-all ${
                        isCurrent
                          ? 'bg-[var(--theme-accent)] text-[var(--theme-accent-contrast)] shadow-[0_0_14px_var(--theme-accent-55)] scale-110'
                          : isCompleted
                          ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/50'
                          : 'bg-[var(--theme-bg)] text-[var(--theme-text-muted)] border border-[var(--theme-border-subtle)]'
                      }">
                        <i data-lucide="${step.icon}" class="w-4 h-4"></i>
                      </div>
                      <span class="text-[10px] font-semibold leading-tight line-clamp-1 ${isCurrent ? 'text-[var(--theme-accent)]' : isCompleted ? 'text-[var(--theme-text)]' : 'text-[var(--theme-text-muted)]'}">${step.title}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="p-4 border-t border-[var(--theme-border-subtle)] bg-[var(--theme-surface)] flex flex-wrap items-center justify-between gap-3">
            <span class="text-[11px] text-[var(--theme-text-muted)]">একটি ডিজিটাল কপি অরা টাইমপিস সিস্টেমে সংরক্ষিত আছে (Digital Invoice Saved)।</span>
            <div class="flex items-center gap-2">
              <button id="memo-close-bottom" type="button" class="btn-champagne-gold px-5 py-2 rounded-xl font-bold text-xs tracking-wide transition-all">
                বন্ধ করুন (Close)
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const closeMemo = () => {
      state.cashMemoOrder = null;
      state.cashMemoIsFreshSuccess = false;
      renderCashMemoModal();
    };
    document.getElementById('cash-memo-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'cash-memo-backdrop') closeMemo();
    });
    document.getElementById('memo-close-top')?.addEventListener('click', closeMemo);
    document.getElementById('memo-close-bottom')?.addEventListener('click', closeMemo);
    document.getElementById('memo-print-btn')?.addEventListener('click', () => window.print());
    document.getElementById('memo-copy-serial')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(order.warrantySerial);
      state.serialCopied = true;
      renderCashMemoModal();
      setTimeout(() => {
        state.serialCopied = false;
        if (state.cashMemoOrder) renderCashMemoModal();
      }, 2000);
    });
    refreshIcons();
  }

  function renderParcelTracker() {
    const root = document.getElementById('tracker-root');
    if (!root) return;
    const found = state.trackerFoundOrder;
    const normalizedFoundStatus = found ? String(found.status || '').trim().toLowerCase() : '';
    const currentIdx = found
      ? TRACKER_STEPS.findIndex(
          (s) =>
            s.titleEn.toLowerCase() === normalizedFoundStatus ||
            s.title === String(found.status || '').trim()
        )
      : 0;
    const activeIndex = currentIdx >= 0 ? currentIdx : 0;

    root.innerHTML = `
      <section id="parcel-tracker-section" class="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="glass-panel rounded-3xl p-6 sm:p-10">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div class="flex items-center gap-2 text-[var(--theme-accent)] text-xs font-bold uppercase tracking-widest mb-1">
                <i data-lucide="truck" class="w-3.5 h-3.5"></i>
                <span>রিয়েল-টাইম কুরিয়ার ও ওয়ারেন্টি ট্র্যাকিং</span>
              </div>
              <h2 class="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">আপনার ঘড়ির ডেলিভারি ট্র্যাকিং</h2>
              <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
                অর্ডার কোড (যেমন: <strong class="text-[var(--theme-accent)]">ATS-8821</strong>) অথবা আপনার ১১ ডিজিটের মোবাইল নম্বর লিখুন।
              </p>
            </div>

            <form id="tracker-search-form" class="flex gap-2 w-full md:w-auto">
              <div class="relative flex-1 md:w-72">
                <input
                  id="tracker-search-input"
                  type="text"
                  placeholder="ATS-8821 বা ফোন নম্বর লিখুন..."
                  value="${escapeHtml(state.trackerSearchInput)}"
                  class="w-full pl-9 pr-3 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] font-mono"
                />
                <i data-lucide="search" class="w-4 h-4 text-[var(--theme-text-muted)] absolute left-3 top-3 pointer-events-none"></i>
              </div>
              <button type="submit" ${state.trackerLoading ? 'disabled' : ''} class="btn-champagne-gold px-4 py-2.5 text-xs font-bold rounded-xl tracking-wide transition-all shrink-0 disabled:opacity-70">
                ${state.trackerLoading ? 'খোঁজা হচ্ছে...' : 'ট্র্যাক করুন'}
              </button>
            </form>
          </div>

          ${
            state.trackerError
              ? `
            <div class="p-6 text-center text-[var(--theme-text-muted)] bg-[var(--theme-bg-90)] rounded-2xl border border-rose-500/30 flex items-center justify-center gap-2 text-xs">
              <i data-lucide="alert-circle" class="w-4 h-4 text-[var(--theme-danger-text)]"></i>
              <span>${escapeHtml(state.trackerError)}</span>
            </div>
          `
              : found
              ? `
            <div class="p-6 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-6">
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-[var(--theme-border-subtle)]">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-base font-bold text-[var(--theme-text)]">অর্ডার ${escapeHtml(found.orderNumber)}</span>
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border-subtle)]">${escapeHtml(getStatusBn(found.status))}</span>
                  </div>
                  <p class="text-xs text-[var(--theme-text-muted)] mt-0.5">মডেল: <strong class="text-[var(--theme-text)]">${escapeHtml(found.watchTitle)}</strong>${found.quantity ? ` (${found.quantity} টি)` : ''}</p>
                </div>
                <div class="flex flex-wrap items-center gap-3">
                  <span class="text-xs text-[var(--theme-text-muted)]">ওয়ারেন্টি সিরিয়াল: <strong class="font-mono text-[var(--theme-accent)]">${escapeHtml(found.warrantySerial)}</strong></span>
                  ${
                    found.isFullReceipt
                      ? `<button id="tracker-view-memo-btn" type="button" class="px-3 py-1.5 rounded-lg bg-[var(--theme-bg)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] text-[var(--theme-accent)] text-xs font-bold border border-[var(--theme-border-subtle)] transition-colors">
                           মেমো দেখুন
                         </button>`
                      : ''
                  }
                </div>
              </div>

              <div class="grid grid-cols-5 gap-2 pt-2">
                ${TRACKER_STEPS.map((step, idx) => {
                  const isCompleted = idx < activeIndex;
                  const isCurrent = idx === activeIndex;
                  return `
                    <div class="flex flex-col items-center text-center">
                      <div class="w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all ${
                        isCurrent
                          ? 'bg-[var(--theme-accent)] text-[var(--theme-accent-contrast)] shadow-[0_0_16px_var(--theme-accent-55)] scale-110'
                          : isCompleted
                          ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/50'
                          : 'bg-[var(--theme-bg)] text-[var(--theme-text-muted)] border border-[var(--theme-border-subtle)]'
                      }">
                        <i data-lucide="${step.icon}" class="w-5 h-5"></i>
                      </div>
                      <span class="text-xs font-bold line-clamp-1 ${isCurrent ? 'text-[var(--theme-accent)]' : isCompleted ? 'text-[var(--theme-text)]' : 'text-[var(--theme-text-muted)]'}">${step.title}</span>
                    </div>
                  `;
                }).join('')}
              </div>

              <div class="flex flex-wrap items-center justify-between text-xs text-[var(--theme-text-muted)] pt-3 border-t border-[var(--theme-border-subtle)] gap-2">
                <span>ডেলিভারি এলাকা: <strong class="text-[var(--theme-text)]">${escapeHtml(found.deliveryArea || (found.location === 'inside' ? 'Inside City (ঢাকা সিটি)' : 'Outside City (ঢাকার বাইরে)'))}</strong></span>
                ${found.orderDate ? `<span>অর্ডার তারিখ: <strong class="text-[var(--theme-text)] font-mono">${escapeHtml(found.orderDate)}</strong></span>` : ''}
                <span>
                  কুরিয়ার পার্টনার:
                  <strong class="text-[var(--theme-accent)]">${escapeHtml(found.courierName || (found.location === 'inside' ? 'অরা এক্সপ্রেস সিটি রাইডার' : 'স্টেডফাস্ট কুরিয়ার এক্সপ্রেস'))}</strong>
                </span>
              </div>
            </div>
          `
              : state.trackerHasSearched
              ? `
            <div class="p-6 text-center text-[var(--theme-text-muted)] bg-[var(--theme-bg-90)] rounded-2xl border border-rose-500/30 flex items-center justify-center gap-2 text-xs">
              <i data-lucide="alert-circle" class="w-4 h-4 text-[var(--theme-danger-text)]"></i>
              <span>অর্ডার খুঁজে পাওয়া যায়নি। সঠিক অর্ডার কোড বা মোবাইল নম্বর দিন।</span>
            </div>
          `
              : `
            <div class="p-5 text-center text-[var(--theme-text-muted)] bg-[var(--theme-bg-80)] rounded-2xl border border-[var(--theme-border-subtle)] text-xs">
              আপনার অর্ডার কোড (যেমন: <strong class="text-[var(--theme-accent)] font-mono">ATS-8821</strong>) অথবা অর্ডারে ব্যবহৃত মোবাইল নম্বর দিয়ে রিয়েল-টাইম ডেলিভারি স্ট্যাটাস দেখুন।
            </div>
          `
          }
        </div>
      </section>
    `;

    document.getElementById('tracker-search-input')?.addEventListener('input', (e) => {
      state.trackerSearchInput = e.target.value;
    });
    document.getElementById('tracker-search-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const query = state.trackerSearchInput.trim().replace(/^#+/, '').trim();
      if (!query || state.trackerLoading) return;
      state.trackerHasSearched = true;
      state.trackerLoading = true;
      state.trackerError = '';
      renderParcelTracker();

      const findInSessionOrders = (q) => {
        const upperQ = q.toUpperCase();
        const digitsQ = normalizePhoneNumber(q);
        const candidates = [
          ...(state.sessionOrders || []),
          ...(state.adminAuthenticated ? state.orders || [] : []),
        ];
        return (
          candidates.find((o) => {
            const codeMatch = String(o.orderNumber || '').trim().toUpperCase() === upperQ;
            const phoneDigits = normalizePhoneNumber(o.phone);
            const phoneMatch =
              digitsQ.length >= 10 && phoneDigits.slice(-11) === digitsQ.slice(-11);
            return codeMatch || phoneMatch;
          }) || null
        );
      };

      try {
        const result = await AuraSupabase.trackOrder(query);
        state.trackerFoundOrder = result || findInSessionOrders(query);
      } catch (err) {
        console.error(
          'Order tracking RPC failed:',
          err?.message || err,
          err?.details || '',
          err
        );
        const sessionMatch = findInSessionOrders(query);
        if (sessionMatch) {
          state.trackerFoundOrder = sessionMatch;
          state.trackerError = '';
        } else {
          state.trackerFoundOrder = null;
          state.trackerError = 'ট্র্যাকিং তথ্য লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।';
        }
      } finally {
        state.trackerLoading = false;
        renderParcelTracker();
      }
    });
    document.getElementById('tracker-view-memo-btn')?.addEventListener('click', () => {
      if (state.trackerFoundOrder && state.trackerFoundOrder.isFullReceipt) {
        state.cashMemoOrder = state.trackerFoundOrder;
        state.cashMemoIsFreshSuccess = false;
        renderCashMemoModal();
      }
    });
    refreshIcons();
  }
  // ==========================================
  // 6. REVIEWS, FAQ, FOOTER
  // ==========================================
  function renderReviews() {
    const root = document.getElementById('reviews-root');
    if (!root) return;
    const avg = (
      state.reviews.reduce((acc, r) => acc + r.rating, 0) / (state.reviews.length || 1)
    ).toFixed(1);

    root.innerHTML = `
      <section id="reviews-section" class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div class="flex items-center gap-2 text-[var(--theme-accent)] text-xs font-bold tracking-wide mb-1.5">
              <i data-lucide="star" class="w-3.5 h-3.5 fill-current text-[var(--theme-accent)]"></i>
              <span>ভেরিফাইড বাংলাদেশি ক্রেতাদের অভিজ্ঞতা</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">গ্রাহকদের বাস্তব রিভিউ ও রেটিং</h2>
            <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-1">
              সারা বাংলাদেশ থেকে ক্যাশ অন ডেলিভারিতে প্যাকেট চেক করে অরিজিনাল অরা টাইমপিস সংগ্রহ করা ক্রেতাদের মূল্যবান প্রতিক্রিয়া।
            </p>
          </div>

          <div class="flex items-center gap-4">
            <div class="glass-panel flex items-center gap-2.5 p-3 rounded-2xl">
              <div class="flex items-center gap-1 text-[var(--theme-accent)]">
                ${[0, 1, 2, 3, 4].map(() => '<i data-lucide="star" class="w-4 h-4 fill-current"></i>').join('')}
              </div>
              <div class="border-l border-[var(--theme-border-subtle)] pl-2.5">
                <span class="text-sm font-bold text-[var(--theme-text)] tabular-nums">${avg}</span>
                <span class="text-[10px] text-[var(--theme-text-muted)] block">/ ৫.০ গড় রেটিং</span>
              </div>
            </div>
            <button id="open-review-modal-btn" type="button" class="btn-champagne-gold flex items-center gap-2 px-4 py-3 font-bold rounded-xl text-xs tracking-wide transition-all active:scale-95">
              <i data-lucide="message-square-plus" class="w-4 h-4"></i>
              <span>রিভিউ দিন</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${state.reviews
            .map(
              (rev) => `
            <article class="glass-panel glass-panel-hover flex flex-col justify-between p-6 rounded-2xl">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <div class="flex items-center gap-1 text-[var(--theme-accent)]">
                    ${[0, 1, 2, 3, 4]
                      .map(
                        (i) =>
                          `<i data-lucide="star" class="w-3.5 h-3.5 ${i < rev.rating ? 'fill-current text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)]'}"></i>`
                      )
                      .join('')}
                  </div>
                  ${
                    rev.verified
                      ? `<span class="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--theme-accent)] bg-[var(--theme-accent-10)] px-2 py-0.5 rounded-full border border-[var(--theme-border-subtle)]">
                           <i data-lucide="shield-check" class="w-3 h-3 text-[var(--theme-accent)]"></i>
                           <span>ভেরিফাইড ক্রেতা</span>
                         </span>`
                      : `<span class="inline-flex items-center gap-1 text-[10px] font-medium text-[var(--theme-text-muted)] bg-[var(--theme-bg-90)] px-2 py-0.5 rounded-full border border-[var(--theme-border-subtle)]">
                           <span>গ্রাহক মতামত</span>
                         </span>`
                  }
                </div>
                <div class="text-[11px] font-bold text-[var(--theme-accent)] tracking-wide mb-2">${escapeHtml(rev.watchModel)}</div>
                <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed italic">"${escapeHtml(rev.comment)}"</p>
              </div>

              <div class="pt-4 mt-4 border-t border-[var(--theme-border-subtle)] flex items-center justify-between text-xs">
                <div>
                  <h4 class="font-bold text-[var(--theme-text)]">${escapeHtml(rev.name)}</h4>
                  <p class="text-[11px] text-[var(--theme-text-muted)] flex items-center gap-1 mt-0.5">
                    <i data-lucide="map-pin" class="w-3 h-3 text-[var(--theme-accent)]"></i>
                    <span>${escapeHtml(rev.city)}</span>
                  </p>
                </div>
                <span class="text-[10px] text-[var(--theme-text-muted)]">${escapeHtml(rev.date)}</span>
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        ${
          state.isReviewModalOpen
            ? `
          <div id="review-modal-backdrop" class="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[var(--theme-backdrop)] backdrop-blur-sm">
            <div class="glass-panel relative w-full max-w-lg rounded-3xl shadow-2xl p-6 sm:p-8">
              <button id="review-modal-close" type="button" class="absolute top-4 right-4 p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]" aria-label="রিভিউ ফর্ম বন্ধ করুন">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
              <h3 class="text-xl font-bold text-[var(--theme-text)] mb-1">আপনার অভিজ্ঞতা শেয়ার করুন</h3>
              <p class="text-xs text-[var(--theme-text-muted)] mb-6">আপনার মতামত বাংলাদেশের অন্য ঘড়িপ্রেমীদের সঠিক সিদ্ধান্ত নিতে সহায়তা করবে।</p>
              <form id="review-submit-form" class="space-y-4 text-xs">
                <div>
                  <label class="text-[var(--theme-text)] font-semibold block mb-1.5">আপনার স্টার রেটিং</label>
                  <div class="flex items-center gap-2">
                    ${[1, 2, 3, 4, 5]
                      .map(
                        (star) => `
                      <button type="button" data-rev-star="${star}" class="p-1 text-[var(--theme-text-muted)] hover:text-[var(--theme-accent-hover)] transition-colors" aria-label="${star} স্টার রেটিং">
                        <i data-lucide="star" class="w-6 h-6 ${star <= state.reviewRating ? 'fill-current text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)]'}"></i>
                      </button>
                    `
                      )
                      .join('')}
                    <span id="review-star-label" class="text-xs font-bold text-[var(--theme-accent)] ml-2">৫ স্টারের মধ্যে ${state.reviewRating} স্টার</span>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="review-name" class="text-[var(--theme-text)] font-semibold block mb-1">আপনার নাম</label>
                    <input id="review-name" type="text" required value="${escapeHtml(state.reviewDraftName)}" placeholder="যেমন: আসিফ মাহমুদ" class="w-full px-3.5 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="review-city" class="text-[var(--theme-text)] font-semibold block mb-1">শহর বা এলাকা</label>
                    <input id="review-city" type="text" value="${escapeHtml(state.reviewDraftCity)}" placeholder="যেমন: ধানমন্ডি, ঢাকা" class="w-full px-3.5 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                </div>

                <div>
                  <label for="review-watch-model" class="text-[var(--theme-text)] font-semibold block mb-1">কোন ঘড়িটি ক্রয় করেছেন?</label>
                  <select id="review-watch-model" class="w-full px-3.5 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] cursor-pointer">
                    ${state.watches.map((w) => `<option value="${escapeHtml(w.title)}" class="bg-[var(--theme-bg)] text-[var(--theme-text)]" ${(state.reviewDraftModel || state.watches[0]?.title) === w.title ? 'selected' : ''}>${escapeHtml(w.title)}</option>`).join('')}
                  </select>
                </div>

                <div>
                  <label for="review-comment" class="text-[var(--theme-text)] font-semibold block mb-1">আপনার রিভিউ লিখুন</label>
                  <textarea id="review-comment" rows="3" required placeholder="ঘড়ির ফিনিশিং, ডায়ালের সৌন্দর্য, ডেলিভারি স্পিড ও ক্যাশ অন ডেলিভারি সার্ভিস নিয়ে আপনার মতামত লিখুন..." class="w-full px-3.5 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml(state.reviewDraftComment)}</textarea>
                </div>

                <div class="pt-2">
                  <button type="submit" ${state.reviewSubmitting ? 'disabled' : ''} class="btn-champagne-gold w-full py-3 font-bold rounded-xl text-xs tracking-wide transition-all disabled:opacity-70">
                    ${state.reviewSubmitting ? 'রিভিউ সংরক্ষণ হচ্ছে...' : 'রিভিউ প্রকাশ করুন'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        `
            : ''
        }
      </section>
    `;

    document.getElementById('open-review-modal-btn')?.addEventListener('click', () => {
      state.isReviewModalOpen = true;
      state.reviewRating = 5;
      state.reviewDraftModel = state.reviewDraftModel || state.watches[0]?.title || 'Aura Sapphire Chronograph';
      renderReviews();
    });

    const closeReviewModal = () => {
      state.isReviewModalOpen = false;
      renderReviews();
    };
    document.getElementById('review-modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'review-modal-backdrop') closeReviewModal();
    });
    document.getElementById('review-modal-close')?.addEventListener('click', closeReviewModal);

    document.getElementById('review-name')?.addEventListener('input', (e) => {
      state.reviewDraftName = e.target.value;
    });
    document.getElementById('review-city')?.addEventListener('input', (e) => {
      state.reviewDraftCity = e.target.value;
    });
    document.getElementById('review-watch-model')?.addEventListener('change', (e) => {
      state.reviewDraftModel = e.target.value;
    });
    document.getElementById('review-comment')?.addEventListener('input', (e) => {
      state.reviewDraftComment = e.target.value;
    });

    root.querySelectorAll('[data-rev-star]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reviewRating = Number(btn.getAttribute('data-rev-star'));
        root.querySelectorAll('[data-rev-star]').forEach((b) => {
          const sVal = Number(b.getAttribute('data-rev-star'));
          const ic = b.querySelector('svg, i');
          if (ic) {
            ic.setAttribute('class', `w-6 h-6 ${sVal <= state.reviewRating ? 'fill-current text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)]'}`);
          }
        });
        const lbl = document.getElementById('review-star-label');
        if (lbl) lbl.textContent = `৫ স্টারের মধ্যে ${state.reviewRating} স্টার`;
      });
    });

    document.getElementById('review-submit-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.reviewSubmitting) return;
      const nameVal = (document.getElementById('review-name')?.value || state.reviewDraftName || '').trim();
      const cityVal = (document.getElementById('review-city')?.value || state.reviewDraftCity || '').trim();
      const modelVal = document.getElementById('review-watch-model')?.value || state.reviewDraftModel || 'Aura Sapphire Chronograph';
      const commentVal = (document.getElementById('review-comment')?.value || state.reviewDraftComment || '').trim();
      if (!nameVal || !commentVal) return;

      state.reviewDraftName = nameVal;
      state.reviewDraftCity = cityVal;
      state.reviewDraftModel = modelVal;
      state.reviewDraftComment = commentVal;
      state.reviewSubmitting = true;
      renderReviews();

      try {
        const uniqueRevId = `rev-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
        const intRating = Math.min(5, Math.max(1, Math.round(Number(state.reviewRating) || 5)));
        const savedReview = await AuraSupabase.insertReview({
          id: uniqueRevId,
          name: nameVal,
          city: cityVal || 'ঢাকা, বাংলাদেশ',
          watchModel: modelVal,
          rating: intRating,
          comment: commentVal,
          date: 'এইমাত্র',
          verified: false,
        });
        state.reviews.unshift(savedReview);
        state.isReviewModalOpen = false;
        state.reviewDraftName = '';
        state.reviewDraftCity = '';
        state.reviewDraftComment = '';
        showToast('আপনার মূল্যবান রিভিউটি সফলভাবে প্রকাশিত হয়েছে!');
      } catch (err) {
        console.error(
          'Review submission failed:',
          err?.message || err,
          err?.details || '',
          err
        );
        const isPermissionErr =
          err?.code === '42501' ||
          String(err?.message || '').toLowerCase().includes('permission denied');
        showToast(
          isPermissionErr
            ? 'ডাটাবেস পারমিশন ত্রুটির কারণে রিভিউ সংরক্ষণ করা যায়নি।'
            : 'দুঃখিত! রিভিউ সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।'
        );
      } finally {
        state.reviewSubmitting = false;
        renderReviews();
      }
    });

    refreshIcons();
  }

  function renderFaqList() {
    const listRoot = document.getElementById('faq-list-root');
    if (!listRoot) return;
    const q = state.faqSearchQuery.toLowerCase().trim();
    const filtered = q
      ? state.faqs.filter(
          (f) =>
            f.question.toLowerCase().includes(q) ||
            f.answer.toLowerCase().includes(q) ||
            f.category.toLowerCase().includes(q)
        )
      : state.faqs;

    if (filtered.length === 0) {
      listRoot.innerHTML = `
        <div class="glass-panel p-8 text-center text-[var(--theme-text-muted)] rounded-2xl">
          <p class="text-sm font-semibold text-[var(--theme-text)]">"${escapeHtml(state.faqSearchQuery)}" সম্পর্কিত কোনো প্রশ্ন মেলেনি</p>
          <p class="text-xs text-[var(--theme-text-muted)] mt-1">নিচে বাম পাশের AI অ্যাসিস্ট্যান্টকে প্রশ্ন করুন অথবা আমাদের হোয়াটসঅ্যাপে যোগাযোগ করুন।</p>
          <button id="faq-empty-reset" type="button" class="mt-3 px-4 py-1.5 bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border-subtle)] rounded-lg text-xs font-semibold">
            সার্চ রিসেট করুন
          </button>
        </div>
      `;
      document.getElementById('faq-empty-reset')?.addEventListener('click', () => {
        state.faqSearchQuery = '';
        const inp = document.getElementById('faq-search-input');
        if (inp) inp.value = '';
        document.getElementById('faq-clear-btn')?.classList.add('hidden');
        renderFaqList();
      });
      return;
    }

    listRoot.innerHTML = `
      <div class="space-y-3.5">
        ${filtered
          .map((faq) => {
            const isOpen = state.faqOpenId === faq.id;
            return `
            <div class="glass-panel rounded-2xl transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'border-[var(--theme-border)] shadow-[var(--theme-card-shadow)]'
                : 'hover:border-[var(--theme-border)] hover:bg-[var(--theme-surface-elevated)]'
            }">
              <button
                type="button"
                data-faq-toggle="${escapeHtml(faq.id)}"
                class="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                aria-expanded="${isOpen ? 'true' : 'false'}"
              >
                <div class="flex items-center gap-3">
                  <span class="w-2 h-2 rounded-full bg-[var(--theme-accent)] shrink-0"></span>
                  <div>
                    <span class="text-[11px] font-bold text-[var(--theme-accent)] block mb-0.5">${escapeHtml(faq.category)}</span>
                    <h3 class="text-sm sm:text-base font-bold text-[var(--theme-text)] leading-snug">${escapeHtml(faq.question)}</h3>
                  </div>
                </div>
                <div class="p-1.5 rounded-xl border border-[var(--theme-border-subtle)] text-[var(--theme-accent)] transition-transform duration-200 shrink-0 ${
                  isOpen ? 'rotate-180 bg-[var(--theme-accent-20)]' : 'bg-[var(--theme-bg-90)]'
                }">
                  <i data-lucide="chevron-down" class="w-4 h-4"></i>
                </div>
              </button>
              ${
                isOpen
                  ? `
                <div class="px-5 pb-5 pt-1 text-xs sm:text-sm text-[var(--theme-text)] leading-relaxed border-t border-[var(--theme-border-subtle)] space-y-2 whitespace-pre-line">
                  <p>${escapeHtml(faq.answer)}</p>
                  ${
                    faq.category.includes('ওয়ারেন্টি')
                      ? `<div class="inline-flex items-center gap-1.5 text-xs text-[var(--theme-accent)] font-semibold pt-1"><i data-lucide="shield-check" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i><span>প্রতিটি ঘড়িতে ডিজিটাল ওয়ারেন্টি কোড স্বয়ংক্রিয়ভাবে একটিভ থাকে।</span></div>`
                      : ''
                  }
                  ${
                    faq.category.includes('ওয়াটার')
                      ? `<div class="inline-flex items-center gap-1.5 text-xs text-[var(--theme-accent)] font-semibold pt-1"><i data-lucide="droplets" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i><span>পানিতে নেওয়ার পূর্বে ক্রাউন শক্ত করে লাগানো আছে কিনা যাচাই করুন।</span></div>`
                      : ''
                  }
                </div>
              `
                  : ''
              }
            </div>
          `;
          })
          .join('')}
      </div>
    `;

    listRoot.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-faq-toggle');
        state.faqOpenId = state.faqOpenId === id ? null : id;
        renderFaqList();
      });
    });
    refreshIcons();
  }

  function renderFaqSection() {
    const root = document.getElementById('faq-root');
    if (!root) return;
    root.innerHTML = `
      <section id="faq-section" class="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-2xl mx-auto mb-10">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] text-[var(--theme-accent)] text-xs font-semibold mb-2">
            <i data-lucide="help-circle" class="w-3.5 h-3.5"></i>
            <span>গ্রাহক সহায়তা ও নির্দেশিকা</span>
          </div>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-[var(--theme-text)]">সাধারণ জিজ্ঞাসা ও প্রশ্নোত্তর</h2>
          <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] mt-2">
            ঘড়ির ১০০% আসল হওয়ার নিশ্চয়তা, ওয়াটার রেজিস্ট্যান্স রেটিং, ২ বছরের আন্তর্জাতিক ওয়ারেন্টি এবং প্যাকেট খুলে ক্যাশ অন ডেলিভারি সম্পর্কিত সকল তথ্য।
          </p>
        </div>

        <div class="relative max-w-xl mx-auto mb-8">
          <input
            id="faq-search-input"
            type="text"
            placeholder="প্রশ্ন বা বিষয় খুঁজুন (যেমন: ওয়ারেন্টি, ডেলিভারি, ওয়াটারপ্রুফ, COD, রিটার্ন)..."
            value="${escapeHtml(state.faqSearchQuery)}"
            class="w-full pl-10 pr-20 py-3 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-2xl text-xs sm:text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)] shadow-lg"
          />
          <i data-lucide="search" class="w-4 h-4 text-[var(--theme-accent)] absolute left-3.5 top-3.5 pointer-events-none"></i>
          <button id="faq-clear-btn" type="button" class="${state.faqSearchQuery ? '' : 'hidden '}absolute right-3.5 top-3.5 text-xs text-[var(--theme-accent)] hover:underline">
            মুছুন
          </button>
        </div>

        <div id="faq-list-root"></div>
      </section>
    `;

    const faqIn = document.getElementById('faq-search-input');
    const faqClr = document.getElementById('faq-clear-btn');
    faqIn?.addEventListener('input', (e) => {
      state.faqSearchQuery = e.target.value;
      faqClr?.classList.toggle('hidden', !state.faqSearchQuery);
      renderFaqList();
    });
    faqClr?.addEventListener('click', () => {
      state.faqSearchQuery = '';
      if (faqIn) faqIn.value = '';
      faqClr.classList.add('hidden');
      renderFaqList();
    });

    renderFaqList();
    refreshIcons();
  }

  function renderFooter() {
    const root = document.getElementById('footer-root');
    if (!root) return;
    root.innerHTML = `
      <footer class="bg-[var(--theme-bg)] border-t border-[var(--theme-border-subtle)] pt-16 pb-24 text-xs text-[var(--theme-text-muted)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[var(--theme-border-subtle)]">
            <div class="space-y-4">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-[var(--theme-accent-15)] border border-[var(--theme-border-subtle)] flex items-center justify-center text-[var(--theme-accent)]">
                  <i data-lucide="crown" class="w-5 h-5"></i>
                </div>
                <span class="text-lg font-bold text-[var(--theme-text)] uppercase tracking-tight font-['Outfit',sans-serif]">
                  ${renderStoreBrandHtml(getStoreTitle())}
                </span>
              </div>
              <p class="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                বাংলাদেশে ১০০% খাঁটি সুইস ও জাপানিজ মুভমেন্টের লাক্সারি অটোমেটিক, ক্রোনোগ্রাফ ও মিনিমালিস্ট ঘড়ির বিশ্বস্ত প্রতিষ্ঠান। ২ বছরের আন্তর্জাতিক ওয়ারেন্টি ও ক্যাশ অন ডেলিভারি।
              </p>
              <div class="flex items-center gap-2 text-[var(--theme-accent)]">
                <i data-lucide="shield-check" class="w-4 h-4 shrink-0"></i>
                <span class="text-[11px] font-semibold text-[var(--theme-accent-hover)]">অথোরাইজড হরোলজি ডিলার ও ডিজিটাল ওয়ারেন্টি সেন্টার</span>
              </div>
            </div>

            <div>
              <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wide mb-4">কালেকশন সমূহ</h4>
              <ul class="space-y-2.5">
                <li><a href="#catalog-section" class="hover:text-[var(--theme-accent-hover)] transition-colors">অটোমেটিক স্কেলিটন ঘড়ি</a></li>
                <li><a href="#catalog-section" class="hover:text-[var(--theme-accent-hover)] transition-colors">স্যাফায়ার ক্রোনোগ্রাফ এডিশন</a></li>
                <li><a href="#catalog-section" class="hover:text-[var(--theme-accent-hover)] transition-colors">আল্ট্রা-স্লিম মিনিমালিস্ট সিরিজ</a></li>
                <li><a href="#catalog-section" class="hover:text-[var(--theme-accent-hover)] transition-colors">ইতালিয়ান কাফস্কিন লেদার ঘড়ি</a></li>
                <li><a href="#parcel-tracker-section" class="hover:text-[var(--theme-accent-hover)] transition-colors">পার্সেল ট্র্যাকিং ও মেমো যাচাই</a></li>
              </ul>
            </div>

            <div>
              <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wide mb-4">গ্রাহক নিরাপত্তা ও নিশ্চয়তা</h4>
              <ul class="space-y-2.5 text-[var(--theme-text-muted)]">
                <li>• ২ বছরের অফিসিয়াল আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি</li>
                <li>• ডেলিভারিম্যানের সামনে প্যাকেট খুলে চেক করার সুবিধা</li>
                <li>• ৭ দিনের সহজ রিপ্লেসমেন্ট ও এক্সচেঞ্জ গ্যারান্টি</li>
                <li>• ১০০% জেনুইন সুইস ও জাপানি সার্টিফাইড মুভমেন্ট</li>
                <li>• স্ক্র্যাচ-প্রুফ খাঁটি স্যাফায়ার ক্রিস্টাল গ্লাস</li>
              </ul>
            </div>

            <div class="space-y-3">
              <h4 class="text-xs font-bold text-[var(--theme-text)] tracking-wide mb-4">শো-রুম ও যোগাযোগ</h4>
              <div class="flex items-start gap-2.5">
                <i data-lucide="map-pin" class="w-4 h-4 text-[var(--theme-accent)] shrink-0 mt-0.5"></i>
                <span>লেভেল ৪, কনকর্ড বিলকিস টাওয়ার, মাদানী এভিনিউ, গুলশান-২, ঢাকা ১২১২</span>
              </div>
              <div class="flex items-center gap-2.5">
                <i data-lucide="phone" class="w-4 h-4 text-[var(--theme-accent)] shrink-0"></i>
                <a href="tel:${escapeHtml(getHotlineDisplay().replace(/\s+/g, ''))}" class="font-mono text-[var(--theme-text)] hover:text-[var(--theme-accent)] transition-colors">${escapeHtml(getHotlineDisplay())}</a>
              </div>
              <div class="flex items-center gap-2.5">
                <i data-lucide="mail" class="w-4 h-4 text-[var(--theme-accent)] shrink-0"></i>
                <a href="mailto:${escapeHtml(getContactEmail())}" class="text-[var(--theme-text)] hover:text-[var(--theme-accent-hover)] transition-colors break-all">
                  ${escapeHtml(getContactEmail())}
                </a>
              </div>
              <div class="flex items-center gap-2.5">
                <i data-lucide="message-circle" class="w-4 h-4 text-[var(--theme-success-text)] shrink-0"></i>
                <a href="https://wa.me/${escapeHtml(getWhatsAppDigits())}" target="_blank" rel="noreferrer" class="text-[var(--theme-success-text)] hover:underline font-semibold">
                  সরাসরি হোয়াটসঅ্যাপ হটলাইন (${escapeHtml(getHotlineDisplay())})
                </a>
              </div>
              <div class="flex items-center gap-2.5 text-[11px] text-[var(--theme-text-muted)] pt-1">
                <i data-lucide="clock" class="w-3.5 h-3.5 text-[var(--theme-accent)] shrink-0"></i>
                <span>সকাল ১০:০০টা — রাত ১০:০০টা (প্রতিদিন খোলা)</span>
              </div>
            </div>
          </div>

          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[var(--theme-text-muted)]">
            <p>© ২০২৬ ${escapeHtml(getStoreTitle())}। সর্বস্বত্ব সংরক্ষিত।</p>
            <div class="flex items-center gap-4">
              <span class="text-[var(--theme-text-muted)]">সারা বাংলাদেশে ক্যাশ অন ডেলিভারি ও ওপেন বক্স ভেরিফিকেশন প্রযোজ্য</span>
            </div>
          </div>
        </div>
      </footer>
    `;
    refreshIcons();
  }

  // ==========================================
  // 7. BOTTOM-LEFT AI CHATBOT ('Aura Assistant')
  // ==========================================
  function findLocalChatbotReply(text) {
    const lower = text.toLowerCase();
    for (const item of AI_KNOWLEDGE_BASE) {
      if (item.keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
        return item.reply;
      }
    }
    return `ধন্যবাদ আপনার মেসেজের জন্য! Aura Timepiece Studio-তে প্রতিটি ঘড়ির সাথে ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি ও সারা বাংলাদেশে ১০০% ক্যাশ অন ডেলিভারি (প্যাকেট খুলে চেক করার সুবিধা) রয়েছে। যেকোনো জরুরি প্রশ্ন বা সরাসরি বুকিংয়ের জন্য আমাদের অফিসিয়াল হোয়াটসঅ্যাপে (${getHotlineDisplay()}) ক্লিক করুন।`;
  }

  async function sendChatMessage(textToSend) {
    const text = String(textToSend || '').trim();
    if (!text || state.chatIsTyping) return;
    state.chatErrorNotice = null;
    state.chatMessages.push({
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'এইমাত্র',
    });
    state.chatInput = '';
    state.chatIsTyping = true;
    renderChatbot();

    const currentMode = MODEL_MODES.find((m) => m.id === state.chatSelectedMode) || MODEL_MODES[0];

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: state.chatMessages.map((m) => ({
            id: m.id,
            sender: m.sender,
            text: m.text,
          })),
          model: currentMode.modelCode,
          taskType: state.chatSelectedMode,
        }),
      });

      const contentType = resp.headers.get('content-type') || '';
      if (!resp.ok || !contentType.includes('application/json')) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = await resp.json();
      state.chatMessages.push({
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: data.text || findLocalChatbotReply(text),
        timestamp: 'এইমাত্র',
        modelUsed: data.modelUsed || currentMode.modelCode,
      });
    } catch {
      state.chatMessages.push({
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: findLocalChatbotReply(text),
        timestamp: 'এইমাত্র',
        modelUsed: 'অরা লোকাল কনসিয়ার্জ',
      });
    } finally {
      state.chatIsTyping = false;
      renderChatbot();
    }
  }

  function renderChatbot() {
    const root = document.getElementById('chatbot-root');
    if (!root) return;
    const currentMode = MODEL_MODES.find((m) => m.id === state.chatSelectedMode) || MODEL_MODES[0];

    root.innerHTML = `
      ${
        state.chatOpen
          ? `
        <div class="glass-panel w-[calc(100vw-3rem)] sm:w-[410px] h-[32rem] rounded-3xl flex flex-col overflow-hidden mb-3.5 animate-fade-in">
          <div class="p-3.5 bg-[var(--theme-surface)] border-b border-[var(--theme-border-subtle)]">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <div class="relative">
                  <div class="btn-champagne-gold w-9 h-9 rounded-xl flex items-center justify-center shadow-md">
                    <i data-lucide="crown" class="w-5 h-5 fill-current"></i>
                  </div>
                  <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[var(--theme-surface)]"></span>
                </div>
                <div>
                  <div class="flex items-center gap-1.5">
                    <h3 class="text-xs font-bold text-[var(--theme-text)] uppercase tracking-wider font-['Outfit',sans-serif]">Aura Assistant</h3>
                    <span class="text-[9px] font-semibold text-[var(--theme-accent)] bg-[var(--theme-accent-15)] px-1.5 py-0.5 rounded border border-[var(--theme-border-subtle)]">Gemini AI</span>
                  </div>
                  <p class="text-[10px] text-[var(--theme-accent)] font-medium">Luxury Horology Concierge</p>
                </div>
              </div>
              <div class="flex items-center gap-1">
                <button id="chat-reset-btn" type="button" title="নতুন কথোপকথন শুরু করুন" class="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-accent-hover)] hover:bg-[var(--theme-bg)] transition-colors" aria-label="নতুন কথোপকথন শুরু করুন">
                  <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                </button>
                <button id="chat-close-btn" type="button" class="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)] transition-colors" aria-label="চ্যাট বন্ধ করুন">
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
            </div>

            <div class="mt-2.5 pt-2 border-t border-[var(--theme-border-subtle)] flex items-center justify-between">
              <div class="flex items-center gap-1.5">
                <span class="text-[10px] text-[var(--theme-text-muted)] font-medium">মডেল:</span>
                <button id="chat-mode-toggle" type="button" class="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--theme-accent)] bg-[var(--theme-accent-10)] hover:bg-[var(--theme-accent-20)] px-2 py-0.5 rounded-lg border border-[var(--theme-border-subtle)] transition-colors">
                  <i data-lucide="${currentMode.icon}" class="w-3.5 h-3.5 ${currentMode.iconColor}"></i>
                  <span>${currentMode.badge}</span>
                </button>
              </div>
              <span class="text-[10px] text-[var(--theme-text-muted)]">মাল্টি-টার্ন কথোপকথন</span>
            </div>

            ${
              state.chatShowModeSelector
                ? `
              <div class="mt-2 p-1.5 rounded-xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-1 text-xs">
                ${MODEL_MODES.map(
                  (mode) => `
                  <button
                    type="button"
                    data-chat-mode="${mode.id}"
                    class="w-full text-left p-2 rounded-lg flex items-start gap-2.5 transition-all ${
                      state.chatSelectedMode === mode.id
                        ? 'bg-[var(--theme-accent-20)] border border-[var(--theme-accent-55)] text-[var(--theme-text)]'
                        : 'hover:bg-[var(--theme-bg)] text-[var(--theme-text-muted)]'
                    }"
                  >
                    <div class="mt-0.5"><i data-lucide="${mode.icon}" class="w-3.5 h-3.5 ${mode.iconColor}"></i></div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center justify-between">
                        <span class="font-bold text-xs">${mode.name}</span>
                        <span class="text-[9px] text-[var(--theme-accent)] font-mono">${mode.badge}</span>
                      </div>
                      <p class="text-[10px] text-[var(--theme-text-muted)] line-clamp-1 mt-0.5">${mode.description}</p>
                    </div>
                  </button>
                `
                ).join('')}
              </div>
            `
                : ''
            }
          </div>

          <div id="chat-thread-box" class="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-[var(--theme-bg-40)]">
            ${state.chatMessages
              .map(
                (msg) => `
              <div class="flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}">
                <div class="max-w-[88%] p-3 rounded-2xl leading-relaxed ${
                  msg.sender === 'user'
                    ? 'btn-champagne-gold font-semibold rounded-br-sm'
                    : 'bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] text-[var(--theme-text)] rounded-bl-sm shadow-sm'
                }">
                  <p class="whitespace-pre-line">${escapeHtml(msg.text)}</p>
                </div>
                <div class="flex items-center gap-2 text-[9px] text-[var(--theme-text-muted)] mt-1 px-1">
                  <span>${escapeHtml(msg.timestamp)}</span>
                  ${msg.modelUsed ? `<span class="text-[var(--theme-accent)] font-mono">· ${escapeHtml(msg.modelUsed)}</span>` : ''}
                </div>
                ${
                  msg.chips && msg.chips.length > 0
                    ? `
                  <div class="flex flex-col gap-1.5 mt-2.5 w-full">
                    <span class="text-[10px] font-semibold text-[var(--theme-text-muted)]">পরামর্শ ও প্রশ্ন:</span>
                    ${msg.chips
                      .map(
                        (chip) => `
                      <button type="button" data-chat-chip="${escapeHtml(chip)}" class="text-left px-3 py-1.5 rounded-xl bg-[var(--theme-bg-90)] hover:bg-[var(--theme-accent-15)] text-[var(--theme-accent)] text-[11px] font-medium border border-[var(--theme-border-subtle)] hover:border-[var(--theme-accent)] transition-all flex items-center justify-between">
                        <span class="line-clamp-1">${escapeHtml(chip)}</span>
                        <i data-lucide="sparkles" class="w-3 h-3 text-[var(--theme-accent)] shrink-0 ml-1.5"></i>
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                `
                    : ''
                }
              </div>
            `
              )
              .join('')}

            ${
              state.chatIsTyping
                ? `
              <div class="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--theme-surface)] text-[var(--theme-accent)] text-[11px] w-36 border border-[var(--theme-border-subtle)]">
                <span class="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] animate-bounce"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] animate-bounce"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] animate-bounce"></span>
                <span class="text-[10px] text-[var(--theme-text-muted)]">ভাবছে...</span>
              </div>
            `
                : ''
            }
          </div>

          <form id="chat-send-form" class="p-3 bg-[var(--theme-surface)] border-t border-[var(--theme-border-subtle)] flex gap-2">
            <input
              id="chat-text-input"
              type="text"
              placeholder="ঘড়ির মেকানিজম বা ডেলিভারি নিয়ে প্রশ্ন লিখুন..."
              value="${escapeHtml(state.chatInput)}"
              ${state.chatIsTyping ? 'disabled' : ''}
              class="flex-1 px-3.5 py-2.5 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] disabled:opacity-50"
            />
            <button
              type="submit"
              ${state.chatIsTyping ? 'disabled' : ''}
              class="btn-champagne-gold p-2.5 disabled:opacity-40 font-bold rounded-xl transition-all"
              aria-label="বার্তা পাঠান"
            >
              <i data-lucide="send" class="w-4 h-4"></i>
            </button>
          </form>
        </div>
      `
          : ''
      }

      <button
        id="chat-toggle-btn"
        type="button"
        class="glass-panel glass-panel-hover flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 text-[var(--theme-text)] rounded-2xl transition-all transform hover:scale-105 active:scale-95 group"
        aria-label="Toggle Aura Assistant AI Chat"
      >
        <div class="btn-champagne-gold w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center shadow-sm group-hover:rotate-6 transition-transform">
          <i data-lucide="bot" class="w-4 h-4"></i>
        </div>
        <div class="flex flex-col text-left">
          <span class="text-[11px] sm:text-xs font-bold text-[var(--theme-text)] tracking-wide uppercase font-['Outfit',sans-serif] flex items-center gap-1">
            <span>Aura AI</span>
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          </span>
          <span class="hidden sm:inline text-[10px] text-[var(--theme-accent)] font-medium">AI Horology Help</span>
        </div>
      </button>
    `;

    document.getElementById('chat-toggle-btn')?.addEventListener('click', () => {
      state.chatOpen = !state.chatOpen;
      renderChatbot();
      if (state.chatOpen) {
        setTimeout(() => document.getElementById('chat-text-input')?.focus(), 100);
      }
    });
    document.getElementById('chat-close-btn')?.addEventListener('click', () => {
      state.chatOpen = false;
      renderChatbot();
    });
    document.getElementById('chat-reset-btn')?.addEventListener('click', () => {
      state.chatMessages = [{ ...INITIAL_GREETING, id: `msg-${Date.now()}` }];
      state.chatErrorNotice = null;
      renderChatbot();
    });
    document.getElementById('chat-mode-toggle')?.addEventListener('click', () => {
      state.chatShowModeSelector = !state.chatShowModeSelector;
      renderChatbot();
    });
    root.querySelectorAll('[data-chat-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chatSelectedMode = btn.getAttribute('data-chat-mode');
        state.chatShowModeSelector = false;
        renderChatbot();
      });
    });
    root.querySelectorAll('[data-chat-chip]').forEach((btn) => {
      btn.addEventListener('click', () => sendChatMessage(btn.getAttribute('data-chat-chip')));
    });
    document.getElementById('chat-text-input')?.addEventListener('input', (e) => {
      state.chatInput = e.target.value;
    });
    document.getElementById('chat-send-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      sendChatMessage(state.chatInput);
    });

    const thread = document.getElementById('chat-thread-box');
    if (thread) thread.scrollTop = thread.scrollHeight;
    refreshIcons();
  }

  // ==========================================
  // 8. ADMIN MANAGEMENT PANEL MODAL
  // ==========================================
  function renderAdminModal() {
    const root = document.getElementById('admin-modal-root');
    if (!root) return;
    if (!state.isAdminOpen) {
      root.innerHTML = '';
      return;
    }

    const totalOrdersCount = state.orders.length;
    const pendingOrdersCount = state.orders.filter(
      (o) => String(o.status || '').trim().toLowerCase() === 'order placed'
    ).length;
    const unverifiedReviewsCount = state.reviews.filter((r) => !r.verified).length;
    const deliveredOrdersCount = state.orders.filter(
      (o) => String(o.status || '').trim().toLowerCase() === 'delivered'
    ).length;
    const totalRevenueBdt = state.orders.reduce(
      (acc, o) => acc + (Number(o.grandTotal) || 0),
      0
    );
    const totalProductsCount = state.watches.length;
    const totalReviewsCount = state.reviews.length;
    const activePromosCount = state.promoCodes.filter((p) => p.active).length;
    const totalTouchesCount = state.productInteractions.length;

    const catBnMap = {
      automatic: 'অটোমেটিক',
      chronograph: 'ক্রোনোগ্রাফ',
      minimalist: 'মিনিমালিস্ট',
      'luxury-leather': 'লাক্সারি লেদার',
      quartz: 'কোয়ার্টজ',
    };

    const getOrderStatusBadgeCls = (status) => {
      const s = String(status || '').trim().toLowerCase();
      if (s === 'delivered') return 'bg-emerald-500/20 text-[var(--theme-success-text)] border-emerald-500/40';
      if (s === 'out for delivery') return 'bg-amber-500/20 text-[var(--theme-warning-text)] border-amber-500/40';
      if (s === 'packed') return 'bg-[var(--theme-accent-20)] text-[var(--theme-accent)] border-[var(--theme-accent-40)]';
      if (s === 'verified') return 'bg-sky-500/20 text-[var(--theme-info-text)] border-sky-500/40';
      return 'bg-[var(--theme-surface)] text-[var(--theme-text)] border-[var(--theme-border-subtle)]';
    };

    const toWaDigits = (phone) => {
      const d = String(phone || '').replace(/\D/g, '');
      if (d.length === 11 && d.startsWith('01')) return '88' + d;
      return d;
    };

    const getFilteredOrders = () => {
      const q = String(state.adminOrderSearch || '').trim().toLowerCase();
      const stFilter = String(state.adminOrderStatusFilter || 'all').toLowerCase();
      return state.orders.filter((ord) => {
        const statusOk =
          stFilter === 'all' || String(ord.status || '').trim().toLowerCase() === stFilter;
        if (!statusOk) return false;
        if (!q) return true;
        const hay = [
          ord.orderNumber,
          ord.customerName,
          ord.phone,
          ord.address,
          ord.watchTitle,
          ord.warrantySerial,
          ord.courierName,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    };

    const getFilteredProducts = () => {
      const q = String(state.adminProductSearch || '').trim().toLowerCase();
      const stFilter = String(state.adminProductStatusFilter || 'all').toLowerCase();
      return state.watches.filter((w) => {
        const statusOk =
          stFilter === 'all' || String(w.stockStatus || '').trim().toLowerCase() === stFilter;
        if (!statusOk) return false;
        if (!q) return true;
        const hay = [w.title, w.category, w.movement, w.strapMaterial, w.descriptionBn, w.description]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      });
    };

    const getFilteredReviews = () => {
      const q = String(state.adminReviewSearch || '').trim().toLowerCase();
      const rf = state.adminReviewFilter || 'all';
      return state.reviews.filter((rev) => {
        if (rf === 'verified' && !rev.verified) return false;
        if (rf === 'unverified' && rev.verified) return false;
        if (!q) return true;
        const hay = [rev.name, rev.city, rev.watchModel, rev.comment].join(' ').toLowerCase();
        return hay.includes(q);
      });
    };

    const renderOrdersRowsHtml = () => {
      if (state.adminOrdersLoading) {
        return `<tr><td colspan="6" class="p-8 text-center text-[var(--theme-text-muted)] text-xs">গ্রাহকদের অর্ডার Supabase থেকে লোড হচ্ছে...</td></tr>`;
      }
      const list = getFilteredOrders();
      if (list.length === 0) {
        return `<tr><td colspan="6" class="p-8 text-center text-[var(--theme-text-muted)] text-xs">${
          state.orders.length === 0
            ? 'এখনও কোনো অর্ডার পাওয়া যায়নি। নতুন অর্ডার আসলে এখানে দেখা যাবে।'
            : 'সার্চ বা ফিল্টার অনুযায়ী কোনো অর্ডার পাওয়া যায়নি।'
        }</td></tr>`;
      }
      return list
        .map((ord) => {
          const waNum = toWaDigits(ord.phone);
          return `
            <tr class="hover:bg-[var(--theme-surface-elevated)] transition-colors align-top">
              <td class="p-3.5 whitespace-nowrap">
                <span class="font-bold text-[var(--theme-text)] font-mono block">${escapeHtml(ord.orderNumber)}</span>
                <span class="text-[10px] text-[var(--theme-accent)] font-mono block mt-0.5">${escapeHtml(ord.warrantySerial)}</span>
                <span class="text-[10px] text-[var(--theme-text-muted)] block mt-0.5">${escapeHtml(ord.orderDate || '—')}</span>
              </td>
              <td class="p-3.5 min-w-[210px]">
                <span class="font-bold text-[var(--theme-text)] block">${escapeHtml(ord.customerName)}</span>
                <div class="flex flex-wrap items-center gap-1.5 mt-1">
                  <span class="text-[11px] text-[var(--theme-accent)] font-mono">${escapeHtml(ord.phone)}</span>
                  <button type="button" data-copy-phone="${escapeHtml(ord.phone)}" class="p-1 rounded bg-[var(--theme-surface)] hover:bg-[var(--theme-accent)] text-[var(--theme-text-muted)] hover:text-[var(--theme-accent-contrast)] border border-[var(--theme-border-subtle)] transition-colors" title="নম্বর কপি করুন" aria-label="নম্বর কপি করুন">
                    <i data-lucide="copy" class="w-3 h-3"></i>
                  </button>
                  <a href="tel:${escapeHtml(ord.phone)}" class="p-1 rounded bg-[var(--theme-surface)] hover:bg-sky-500/20 text-[var(--theme-info-text)] border border-[var(--theme-border-subtle)] transition-colors" title="সরাসরি কল করুন" aria-label="কল করুন">
                    <i data-lucide="phone" class="w-3 h-3"></i>
                  </a>
                  <a href="https://wa.me/${escapeHtml(waNum)}" target="_blank" rel="noreferrer" class="p-1 rounded bg-emerald-500/15 hover:bg-emerald-500/30 text-[var(--theme-success-text)] border border-emerald-500/30 transition-colors" title="হোয়াটসঅ্যাপে মেসেজ করুন" aria-label="হোয়াটসঅ্যাপ">
                    <i data-lucide="message-circle" class="w-3 h-3"></i>
                  </a>
                </div>
                <p class="text-[10px] text-[var(--theme-text-muted)] mt-1 leading-relaxed max-w-[230px] break-words">${escapeHtml(ord.address)}</p>
                ${ord.notes ? `<p class="text-[10px] text-[var(--theme-accent)] italic mt-0.5">নোট: ${escapeHtml(ord.notes)}</p>` : ''}
              </td>
              <td class="p-3.5 min-w-[160px]">
                <span class="text-[var(--theme-text)] font-medium block">${escapeHtml(ord.watchTitle)}</span>
                <span class="text-[10px] text-[var(--theme-text-muted)] block mt-0.5">পরিমাণ: <strong class="text-[var(--theme-text)]">${ord.quantity} টি</strong> · ${ord.location === 'inside' ? 'ঢাকা সিটি' : 'ঢাকার বাইরে'}</span>
                <span class="text-[10px] text-[var(--theme-text-muted)] block mt-0.5">${escapeHtml(ord.courierName || '')}</span>
                ${ord.stockDeducted ? '<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-[var(--theme-success-text)] border border-emerald-500/30 text-[9px] font-semibold inline-block mt-1">স্টক আপডেট হয়েছে</span>' : ''}
              </td>
              <td class="p-3.5 whitespace-nowrap">
                <span class="font-bold text-[var(--theme-accent)] tabular-nums block">${formatBDT(ord.grandTotal)}</span>
                ${ord.couponCode ? `<span class="text-[10px] text-[var(--theme-success-text)] font-mono">কুপন: ${escapeHtml(ord.couponCode)}</span>` : ''}
              </td>
              <td class="p-3.5 whitespace-nowrap">
                <span class="px-2 py-0.5 rounded border text-[10px] font-bold inline-block mb-1.5 ${getOrderStatusBadgeCls(ord.status)}">${escapeHtml(getStatusBn(ord.status))}</span>
                <select data-admin-ord-status="${escapeHtml(ord.id)}" class="block w-full px-2 py-1 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-lg text-[var(--theme-accent)] text-[11px] font-semibold focus:outline-none focus:border-[var(--theme-accent)] cursor-pointer">
                  ${['Order Placed', 'Verified', 'Packed', 'Out for Delivery', 'Delivered']
                    .map((s) => `<option value="${s}" ${ord.status === s ? 'selected' : ''}>${escapeHtml(getStatusBn(s))}</option>`)
                    .join('')}
                </select>
              </td>
              <td class="p-3.5 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <button type="button" data-admin-ord-edit="${escapeHtml(ord.id)}" class="p-1.5 rounded-lg bg-[var(--theme-surface)] text-[var(--theme-accent)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] transition-colors border border-[var(--theme-border-subtle)]" title="অর্ডার এডিট করুন" aria-label="অর্ডার এডিট">
                    <i data-lucide="edit-2" class="w-3.5 h-3.5"></i>
                  </button>
                  <button type="button" data-admin-ord-del="${escapeHtml(ord.id)}" class="p-1.5 rounded-lg bg-rose-500/15 text-[var(--theme-danger-text)] hover:bg-rose-500 hover:text-[var(--theme-text)] transition-colors border border-rose-500/30" title="অর্ডার ডিলিট করুন" aria-label="অর্ডার ডিলিট">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');
    };

    const renderProductsRowsHtml = () => {
      const list = getFilteredProducts();
      if (list.length === 0) {
        return `<tr><td colspan="6" class="p-8 text-center text-[var(--theme-text-muted)] text-xs">সার্চ বা ফিল্টার অনুযায়ী কোনো ঘড়ি পাওয়া যায়নি।</td></tr>`;
      }
      return list
        .map((w) => {
          const rowDiscPct = calculateDiscountPercent(w.originalPrice, w.price);
          const stCls =
            w.stockStatus === 'Limited Edition'
              ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]'
              : w.stockStatus === 'Few Left'
              ? 'bg-rose-500/20 text-[var(--theme-danger-text)] border border-rose-500/30'
              : w.stockStatus === 'Out of Stock'
              ? 'bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border-subtle)]'
              : 'bg-emerald-500/20 text-[var(--theme-success-text)] border border-emerald-500/30';
          return `
            <tr class="hover:bg-[var(--theme-surface-elevated)] transition-colors">
              <td class="p-3.5">
                <div class="flex items-center gap-3">
                  <img src="${escapeHtml(w.image)}" alt="${escapeHtml(w.title)}" class="w-11 h-11 rounded-lg object-cover bg-[var(--theme-bg)] shrink-0 border border-[var(--theme-border-subtle)]" referrerpolicy="no-referrer" />
                  <div class="min-w-0 max-w-[250px]">
                    <div class="flex items-center gap-1.5">
                      <span class="font-bold text-[var(--theme-text)] truncate">${escapeHtml(w.title)}</span>
                      ${w.featured ? '<span class="px-1.5 py-0.5 rounded bg-[var(--theme-accent-20)] text-[var(--theme-accent)] border border-[var(--theme-accent-30)] text-[9px] font-bold uppercase shrink-0">Featured</span>' : ''}
                    </div>
                    <span class="text-[10px] text-[var(--theme-text-muted)] block truncate">${escapeHtml(w.caseDiameter)} · ${escapeHtml(w.movement)}</span>
                    <span class="text-[10px] text-[var(--theme-text-muted)] block truncate mt-0.5">${escapeHtml(w.descriptionBn || w.description || '')}</span>
                  </div>
                </div>
              </td>
              <td class="p-3.5 text-[var(--theme-text)] font-medium whitespace-nowrap">${escapeHtml(catBnMap[w.category] || w.category)}</td>
              <td class="p-3.5 whitespace-nowrap">
                <div class="flex items-center gap-1.5">
                  <span class="font-bold text-[var(--theme-accent)] tabular-nums">${formatBDT(w.price)}</span>
                  ${rowDiscPct > 0 ? `<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-[var(--theme-danger-text)] border border-rose-500/30 text-[10px] font-bold">-${rowDiscPct}%</span>` : ''}
                </div>
                ${w.originalPrice ? `<span class="text-[10px] text-[var(--theme-text-muted)] line-through tabular-nums block">রেগুলার: ${formatBDT(w.originalPrice)}</span>` : ''}
              </td>
              <td class="p-3.5 whitespace-nowrap">
                <span class="tabular-nums font-semibold text-[var(--theme-text)]">${w.stockCount} টি</span>
              </td>
              <td class="p-3.5 whitespace-nowrap"><span class="px-2 py-0.5 rounded text-[10px] font-semibold ${stCls}">${escapeHtml(getStockStatusBn(w.stockStatus))}</span></td>
              <td class="p-3.5 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <button type="button" data-admin-prod-edit="${escapeHtml(w.id)}" class="p-1.5 rounded-lg bg-[var(--theme-surface)] text-[var(--theme-accent)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] transition-colors border border-[var(--theme-border-subtle)]" aria-label="${escapeHtml(w.title)} সম্পাদনা করুন" title="সম্পূর্ণ তথ্য সম্পাদনা"><i data-lucide="edit-2" class="w-3.5 h-3.5"></i></button>
                  <button type="button" data-admin-prod-del="${escapeHtml(w.id)}" class="p-1.5 rounded-lg bg-rose-500/15 text-[var(--theme-danger-text)] hover:bg-rose-500 hover:text-[var(--theme-text)] transition-colors border border-rose-500/30" aria-label="${escapeHtml(w.title)} মুছে ফেলুন" title="স্টোর থেকে ডিলিট করুন"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');
    };

    const renderReviewsCardsHtml = () => {
      const list = getFilteredReviews();
      if (list.length === 0) {
        return `<div class="p-8 text-center text-[var(--theme-text-muted)] text-xs rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bg-90)]">কোনো রিভিউ পাওয়া যায়নি।</div>`;
      }
      return `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${list
            .map(
              (rev) => `
            <div class="p-4 rounded-2xl bg-[var(--theme-bg-90)] border ${rev.verified ? 'border-[var(--theme-border)]' : 'border-[var(--theme-border-subtle)]'} flex flex-col justify-between gap-3">
              <div class="space-y-2">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-bold text-[var(--theme-text)] text-xs">${escapeHtml(rev.name)}</span>
                      <span class="text-[10px] text-[var(--theme-text-muted)]">· ${escapeHtml(rev.city)}</span>
                      <span class="text-[10px] text-[var(--theme-text-muted)]">· ${escapeHtml(rev.date)}</span>
                    </div>
                    <span class="text-[11px] font-semibold text-[var(--theme-accent)] block mt-0.5">${escapeHtml(rev.watchModel)}</span>
                  </div>
                  <div class="flex items-center gap-0.5 text-[var(--theme-accent)] shrink-0">
                    ${[1, 2, 3, 4, 5]
                      .map((i) => `<i data-lucide="star" class="w-3 h-3 ${i <= rev.rating ? 'fill-current text-[var(--theme-accent)]' : 'text-[var(--theme-text-muted)]'}"></i>`)
                      .join('')}
                  </div>
                </div>
                <p class="text-xs text-[var(--theme-text-muted)] leading-relaxed">"${escapeHtml(rev.comment)}"</p>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--theme-border-subtle)]">
                <button
                  type="button"
                  data-admin-rev-verify="${escapeHtml(rev.id)}"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 border transition-colors ${
                    rev.verified
                      ? 'bg-emerald-500/15 text-[var(--theme-success-text)] border-emerald-500/40 hover:bg-emerald-500/25'
                      : 'bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border-[var(--theme-border-subtle)] hover:border-[var(--theme-accent)] hover:text-[var(--theme-accent)]'
                  }"
                >
                  <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
                  <span>${rev.verified ? 'ভেরিফাইড ব্যাজ সক্রিয়' : 'ভেরিফাইড ব্যাজ দিন'}</span>
                </button>
                <div class="flex items-center gap-1.5">
                  <button type="button" data-admin-rev-edit="${escapeHtml(rev.id)}" class="px-2.5 py-1 rounded-lg bg-[var(--theme-surface)] text-[var(--theme-accent)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] border border-[var(--theme-border-subtle)] text-[11px] font-semibold flex items-center gap-1 transition-colors">
                    <i data-lucide="edit-2" class="w-3 h-3"></i><span>এডিট</span>
                  </button>
                  <button type="button" data-admin-rev-del="${escapeHtml(rev.id)}" class="px-2.5 py-1 rounded-lg bg-rose-500/15 text-[var(--theme-danger-text)] hover:bg-rose-500 hover:text-[var(--theme-text)] border border-rose-500/30 text-[11px] font-semibold flex items-center gap-1 transition-colors">
                    <i data-lucide="trash-2" class="w-3 h-3"></i><span>ডিলিট</span>
                  </button>
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    };

    const getFilteredPromos = () => {
      const q = String(state.adminPromoSearch || '').trim().toLowerCase();
      return state.promoCodes.filter((p) => {
        if (!q) return true;
        return String(p.code || '').toLowerCase().includes(q);
      });
    };

    const renderPromosRowsHtml = () => {
      const list = getFilteredPromos();
      if (list.length === 0) {
        return `<tr><td colspan="6" class="p-8 text-center text-[var(--theme-text-muted)] text-xs">${
          state.promoCodes.length === 0
            ? 'এখনও কোনো প্রমো কোড যুক্ত করা হয়নি। উপরে "+ নতুন প্রমো কোড" বাটনে ক্লিক করে কোড তৈরি করুন।'
            : 'সার্চ অনুযায়ী কোনো প্রমো কোড পাওয়া যায়নি।'
        }</td></tr>`;
      }
      return list
        .map((p) => {
          const discTxt =
            p.discountType === 'fixed'
              ? `${formatBDT(p.discountValue)} ফ্ল্যাট ছাড়`
              : `${toBanglaDigits(p.discountValue)}% ছাড়`;
          const limitTxt =
            p.usageLimit !== null && p.usageLimit !== undefined
              ? `${p.usedCount} / ${p.usageLimit}`
              : `${p.usedCount} / ∞`;
          return `
            <tr class="hover:bg-[var(--theme-surface-elevated)] transition-colors">
              <td class="p-3.5 whitespace-nowrap">
                <span class="px-2.5 py-1 rounded-lg bg-[var(--theme-accent-15)] border border-[var(--theme-border)] text-[var(--theme-accent)] font-mono font-extrabold text-xs tracking-wider">${escapeHtml(p.code)}</span>
              </td>
              <td class="p-3.5 whitespace-nowrap font-bold text-[var(--theme-text)]">${escapeHtml(discTxt)}</td>
              <td class="p-3.5 whitespace-nowrap text-[var(--theme-text-muted)]">
                ${p.minOrderAmount > 0 ? `${formatBDT(p.minOrderAmount)}+` : 'কোনো শর্ত নেই'}
              </td>
              <td class="p-3.5 whitespace-nowrap font-mono text-[var(--theme-text)]">${escapeHtml(limitTxt)}</td>
              <td class="p-3.5 whitespace-nowrap">
                <button
                  type="button"
                  data-admin-promo-toggle="${escapeHtml(p.id)}"
                  class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                    p.active
                      ? 'bg-emerald-500/15 text-[var(--theme-success-text)] border-emerald-500/40 hover:bg-emerald-500/25'
                      : 'bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border-[var(--theme-border-subtle)] hover:border-[var(--theme-accent)]'
                  }"
                >
                  ${p.active ? 'সক্রিয় (Active)' : 'নিষ্ক্রিয় (Paused)'}
                </button>
              </td>
              <td class="p-3.5 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1.5">
                  <button type="button" data-admin-promo-edit="${escapeHtml(p.id)}" class="p-1.5 rounded-lg bg-[var(--theme-surface)] text-[var(--theme-accent)] hover:bg-[var(--theme-accent)] hover:text-[var(--theme-accent-contrast)] transition-colors border border-[var(--theme-border-subtle)]" title="প্রমো কোড এডিট করুন"><i data-lucide="edit-2" class="w-3.5 h-3.5"></i></button>
                  <button type="button" data-admin-promo-del="${escapeHtml(p.id)}" class="p-1.5 rounded-lg bg-rose-500/15 text-[var(--theme-danger-text)] hover:bg-rose-500 hover:text-[var(--theme-text)] transition-colors border border-rose-500/30" title="প্রমো কোড ডিলিট করুন"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                </div>
              </td>
            </tr>
          `;
        })
        .join('');
    };

    const buildWatchAnalytics = () => {
      const map = new Map();
      state.watches.forEach((w) => {
        map.set(w.id, {
          watchId: w.id,
          watchTitle: w.title,
          totalTouches: 0,
          revisits: 0,
          visitors: new Set(),
        });
      });
      state.productInteractions.forEach((ev) => {
        const key = ev.watchId || ev.watchTitle;
        if (!key) return;
        if (!map.has(key)) {
          map.set(key, {
            watchId: ev.watchId || key,
            watchTitle: ev.watchTitle || 'Unknown Watch',
            totalTouches: 0,
            revisits: 0,
            visitors: new Set(),
          });
        }
        const entry = map.get(key);
        entry.totalTouches += 1;
        if (ev.eventType === 'revisit') entry.revisits += 1;
        if (ev.visitorId) entry.visitors.add(ev.visitorId);
      });
      const rows = Array.from(map.values())
        .map((r) => ({
          watchId: r.watchId,
          watchTitle: r.watchTitle,
          totalTouches: r.totalTouches,
          revisits: r.revisits,
          uniqueVisitors: r.visitors.size,
        }))
        .sort((a, b) => b.totalTouches - a.totalTouches || b.revisits - a.revisits);

      const topTouched = rows.find((r) => r.totalTouches > 0) || null;
      const topReturned =
        [...rows].sort((a, b) => b.revisits - a.revisits || b.totalTouches - a.totalTouches).find((r) => r.revisits > 0) ||
        null;
      const totalUniqueVisitors = new Set(
        state.productInteractions.map((e) => e.visitorId).filter(Boolean)
      ).size;

      return { rows, topTouched, topReturned, totalUniqueVisitors };
    };

    const renderSubModalsHtml = () => {
      if (state.adminConfirmModal) {
        const cm = state.adminConfirmModal;
        return `
          <div id="admin-submodal-backdrop" class="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[var(--theme-backdrop)] backdrop-blur-sm">
            <div class="w-full max-w-md rounded-2xl bg-[var(--theme-surface)] border border-rose-500/40 p-6 shadow-2xl space-y-4">
              <div class="flex items-center gap-3">
                <div class="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-[var(--theme-danger-text)] shrink-0">
                  <i data-lucide="alert-triangle" class="w-5 h-5"></i>
                </div>
                <div>
                  <h4 class="text-sm font-bold text-[var(--theme-text)]">${escapeHtml(cm.title)}</h4>
                  <p class="text-xs text-[var(--theme-text-muted)] mt-0.5">${escapeHtml(cm.message)}</p>
                </div>
              </div>
              <div class="flex items-center justify-end gap-2 pt-2 border-t border-[var(--theme-border-subtle)]">
                <button type="button" id="admin-confirm-cancel" class="px-4 py-2 rounded-xl bg-[var(--theme-bg)] hover:bg-[var(--theme-surface-elevated)] border border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] text-xs font-semibold transition-colors">বাতিল</button>
                <button type="button" id="admin-confirm-proceed" ${state.adminSavingAction ? 'disabled' : ''} class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors disabled:opacity-60">
                  ${state.adminSavingAction ? 'মুছে ফেলা হচ্ছে...' : 'হ্যাঁ, স্থায়ীভাবে ডিলিট করুন'}
                </button>
              </div>
            </div>
          </div>
        `;
      }

      if (state.adminOrderModal) {
        const d = state.adminOrderModal.draft;
        return `
          <div id="admin-submodal-backdrop" class="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[var(--theme-backdrop)] backdrop-blur-sm overflow-y-auto">
            <div class="w-full max-w-lg rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] p-5 sm:p-6 shadow-2xl space-y-4 my-auto">
              <div class="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)]">
                <div>
                  <h4 class="text-sm font-bold text-[var(--theme-text)]">অর্ডার তথ্য সম্পাদনা (${escapeHtml(d.orderNumber)})</h4>
                  <p class="text-[11px] text-[var(--theme-text-muted)]">ফোনে গ্রাহকের অনুরোধ অনুযায়ী তথ্য আপডেট করুন</p>
                </div>
                <button type="button" id="admin-order-modal-close" class="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]">
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
              <form id="admin-order-edit-form" class="space-y-3 text-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="adm-ord-name" class="text-[var(--theme-text)] font-semibold block mb-1">গ্রাহকের নাম</label>
                    <input id="adm-ord-name" type="text" required value="${escapeHtml(d.customerName)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-ord-phone" class="text-[var(--theme-text)] font-semibold block mb-1">মোবাইল নম্বর</label>
                    <input id="adm-ord-phone" type="text" required value="${escapeHtml(d.phone)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] font-mono focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                </div>
                <div>
                  <label for="adm-ord-address" class="text-[var(--theme-text)] font-semibold block mb-1">সম্পূর্ণ ডেলিভারি ঠিকানা</label>
                  <textarea id="adm-ord-address" rows="2" required class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml(d.address)}</textarea>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label for="adm-ord-courier" class="text-[var(--theme-text)] font-semibold block mb-1">কুরিয়ার পার্টনার</label>
                    <input id="adm-ord-courier" type="text" required value="${escapeHtml(d.courierName)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-ord-total" class="text-[var(--theme-text)] font-semibold block mb-1">সর্বমোট (৳ BDT)</label>
                    <input id="adm-ord-total" type="number" min="0" required value="${Number(d.grandTotal) || 0}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-accent)] font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-ord-status" class="text-[var(--theme-text)] font-semibold block mb-1">ডেলিভারি স্ট্যাটাস</label>
                    <select id="adm-ord-status" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]">
                      ${['Order Placed', 'Verified', 'Packed', 'Out for Delivery', 'Delivered']
                        .map((s) => `<option value="${s}" ${d.status === s ? 'selected' : ''}>${escapeHtml(getStatusBn(s))}</option>`)
                        .join('')}
                    </select>
                  </div>
                </div>
                <div>
                  <label for="adm-ord-notes" class="text-[var(--theme-text)] font-semibold block mb-1">বিশেষ নোট (Notes)</label>
                  <input id="adm-ord-notes" type="text" value="${escapeHtml(d.notes || '')}" placeholder="ডেলিভারি সংক্রান্ত নোট..." class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                </div>
                <div class="flex items-center justify-end gap-2 pt-3 border-t border-[var(--theme-border-subtle)]">
                  <button type="button" id="admin-order-modal-cancel" class="px-4 py-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] font-semibold hover:text-[var(--theme-text)]">বাতিল</button>
                  <button type="submit" ${state.adminSavingAction ? 'disabled' : ''} class="btn-champagne-gold px-5 py-2 rounded-xl font-bold disabled:opacity-60">
                    ${state.adminSavingAction ? 'সংরক্ষণ হচ্ছে...' : 'অর্ডার আপডেট করুন'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        `;
      }

      if (state.adminProductModal) {
        const pm = state.adminProductModal;
        const d = pm.draft;
        const discPct = calculateDiscountPercent(d.originalPrice, d.price);
        return `
          <div id="admin-submodal-backdrop" class="fixed inset-0 z-[75] flex items-start justify-center p-3 sm:p-6 bg-[var(--theme-backdrop)] backdrop-blur-sm overflow-y-auto">
            <div class="w-full max-w-3xl rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] p-5 sm:p-6 shadow-2xl space-y-4 my-auto">
              <div class="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)]">
                <div>
                  <h4 class="text-sm sm:text-base font-bold text-[var(--theme-text)]">
                    ${pm.mode === 'edit' ? `ঘড়ি সম্পাদনা: ${escapeHtml(d.title)}` : 'লাইভ স্টোরে নতুন ঘড়ি যোগ করুন'}
                  </h4>
                  <p class="text-[11px] text-[var(--theme-text-muted)]">সংরক্ষণের সাথে সাথে Supabase এবং স্টোরফ্রন্টে আপডেট হবে</p>
                </div>
                <div class="flex items-center gap-2">
                  <span id="adm-modal-discount-badge" class="px-2.5 py-1 rounded-md bg-rose-500/20 border border-rose-500/40 text-[var(--theme-danger-text)] text-[10px] font-bold">
                    ${discPct > 0 ? `🔥 ${toBanglaDigits(discPct)}% ছাড়` : 'রেগুলার মূল্য'}
                  </span>
                  <button type="button" id="admin-prod-modal-close" class="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]">
                    <i data-lucide="x" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>

              <form id="admin-product-form" class="space-y-3.5 text-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label for="adm-prod-title" class="text-[var(--theme-text)] font-semibold block mb-1">ঘড়ির নাম (Title)</label>
                    <input id="adm-prod-title" type="text" required value="${escapeHtml(d.title)}" placeholder="Aura Sapphire Chronograph" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-prod-category" class="text-[var(--theme-text)] font-semibold block mb-1">ক্যাটাগরি (Category)</label>
                    <select id="adm-prod-category" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]">
                      <option value="chronograph" ${d.category === 'chronograph' ? 'selected' : ''}>ক্রোনোগ্রাফ (chronograph)</option>
                      <option value="automatic" ${d.category === 'automatic' ? 'selected' : ''}>অটোমেটিক (automatic)</option>
                      <option value="minimalist" ${d.category === 'minimalist' ? 'selected' : ''}>মিনিমালিস্ট (minimalist)</option>
                      <option value="luxury-leather" ${d.category === 'luxury-leather' ? 'selected' : ''}>লাক্সারি লেদার (luxury-leather)</option>
                    </select>
                  </div>
                  <div>
                    <label for="adm-prod-status" class="text-[var(--theme-text)] font-semibold block mb-1">স্টক অবস্থা (Stock Status)</label>
                    <select id="adm-prod-status" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]">
                      <option value="In Stock" ${d.stockStatus === 'In Stock' ? 'selected' : ''}>ইন স্টক (In Stock)</option>
                      <option value="Few Left" ${d.stockStatus === 'Few Left' ? 'selected' : ''}>স্টক সীমিত (Few Left)</option>
                      <option value="Limited Edition" ${d.stockStatus === 'Limited Edition' ? 'selected' : ''}>লিমিটেড এডিশন (Limited Edition)</option>
                      <option value="Out of Stock" ${d.stockStatus === 'Out of Stock' ? 'selected' : ''}>স্টক শেষ (Out of Stock)</option>
                    </select>
                  </div>

                  <div>
                    <label for="adm-prod-original-price" class="text-[var(--theme-text)] font-semibold block mb-1">রেগুলার মূল্য (Original Price ৳)</label>
                    <input id="adm-prod-original-price" type="number" min="0" required value="${Number(d.originalPrice) || 0}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-prod-price" class="text-[var(--theme-text)] font-semibold block mb-1">বিক্রয় মূল্য (Sale Price ৳)</label>
                    <input id="adm-prod-price" type="number" min="0" required value="${Number(d.price) || 0}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-accent)] rounded-xl text-[var(--theme-accent)] font-bold focus:outline-none" />
                  </div>
                  <div>
                    <label for="adm-prod-stock" class="text-[var(--theme-text)] font-semibold block mb-1">স্টকের পরিমাণ (Stock Count)</label>
                    <input id="adm-prod-stock" type="number" min="0" required value="${Number(d.stockCount) || 0}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>

                  <div>
                    <label for="adm-prod-case" class="text-[var(--theme-text)] font-semibold block mb-1">কেস ডায়ামিটার (Case Diameter)</label>
                    <input id="adm-prod-case" type="text" value="${escapeHtml(d.caseDiameter)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-prod-strap" class="text-[var(--theme-text)] font-semibold block mb-1">স্ট্র্যাপ উপাদান (Strap Material)</label>
                    <input id="adm-prod-strap" type="text" value="${escapeHtml(d.strapMaterial)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-prod-glass" class="text-[var(--theme-text)] font-semibold block mb-1">গ্লাস (Glass)</label>
                    <input id="adm-prod-glass" type="text" value="${escapeHtml(d.glass)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>

                  <div>
                    <label for="adm-prod-movement" class="text-[var(--theme-text)] font-semibold block mb-1">মুভমেন্ট (Movement)</label>
                    <input id="adm-prod-movement" type="text" value="${escapeHtml(d.movement)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-prod-water" class="text-[var(--theme-text)] font-semibold block mb-1">ওয়াটার রেজিস্ট্যান্স (Water Resistance)</label>
                    <input id="adm-prod-water" type="text" value="${escapeHtml(d.waterResistance)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-prod-warranty" class="text-[var(--theme-text)] font-semibold block mb-1">ওয়ারেন্টি (Warranty)</label>
                    <input id="adm-prod-warranty" type="text" value="${escapeHtml(d.warranty)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                </div>

                <div class="p-3 rounded-xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div class="sm:col-span-2 flex justify-center">
                    <img id="adm-prod-img-preview" src="${escapeHtml(d.image)}" alt="Preview" class="w-16 h-16 rounded-xl object-cover border border-[var(--theme-border-subtle)] bg-[var(--theme-surface)]" referrerpolicy="no-referrer" />
                  </div>
                  <div class="sm:col-span-7">
                    <label for="adm-prod-img" class="text-[var(--theme-text)] font-semibold block mb-1">ছবির URL অথবা আপলোড করুন</label>
                    <input id="adm-prod-img" type="text" required value="${escapeHtml(d.image)}" class="w-full px-3 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] text-[11px] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div class="sm:col-span-3">
                    <label for="adm-prod-img-file" class="text-[var(--theme-text-muted)] font-semibold block mb-1">ফাইল আপলোড (Base64)</label>
                    <label class="w-full px-3 py-2 rounded-xl bg-[var(--theme-accent-15)] hover:bg-[var(--theme-accent-20)] border border-[var(--theme-accent-40)] text-[var(--theme-accent)] font-bold text-center cursor-pointer block transition-colors">
                      <span>ছবি নির্বাচন</span>
                      <input id="adm-prod-img-file" type="file" accept="image/*" class="hidden" />
                    </label>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="adm-prod-highlights" class="text-[var(--theme-text)] font-semibold block mb-1">হাইলাইটস (প্রতি লাইনে একটি করে লিখুন)</label>
                    <textarea id="adm-prod-highlights" rows="3" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml((d.highlights || []).join('\n'))}</textarea>
                  </div>
                  <div>
                    <label for="adm-prod-desc" class="text-[var(--theme-text)] font-semibold block mb-1">বাংলা বিবরণ (Bengali Description)</label>
                    <textarea id="adm-prod-desc" rows="3" required class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml(d.descriptionBn || d.description || '')}</textarea>
                  </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--theme-border-subtle)]">
                  <label class="inline-flex items-center gap-2 cursor-pointer text-[var(--theme-text)] font-semibold">
                    <input id="adm-prod-featured" type="checkbox" ${d.featured ? 'checked' : ''} class="w-4 h-4 accent-[var(--theme-accent)] rounded" />
                    <span>ফিচার্ড কালেকশনে রাখুন (Featured Watch)</span>
                  </label>
                  <div class="flex items-center gap-2">
                    <button type="button" id="admin-prod-modal-cancel" class="px-4 py-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] font-semibold hover:text-[var(--theme-text)]">বাতিল</button>
                    <button type="submit" ${state.adminSavingAction ? 'disabled' : ''} class="btn-champagne-gold px-5 py-2 rounded-xl font-bold disabled:opacity-60">
                      ${state.adminSavingAction ? 'সংরক্ষণ হচ্ছে...' : pm.mode === 'edit' ? 'আপডেট সংরক্ষণ করুন' : 'লাইভ স্টোরে যোগ করুন'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        `;
      }

      if (state.adminReviewModal) {
        const rm = state.adminReviewModal;
        const d = rm.draft;
        return `
          <div id="admin-submodal-backdrop" class="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[var(--theme-backdrop)] backdrop-blur-sm overflow-y-auto">
            <div class="w-full max-w-lg rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] p-5 sm:p-6 shadow-2xl space-y-4 my-auto">
              <div class="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)]">
                <h4 class="text-sm font-bold text-[var(--theme-text)]">
                  ${rm.mode === 'edit' ? 'রিভিউ সম্পাদনা করুন' : 'নতুন অফিশিয়াল / ক্রেতা রিভিউ যোগ করুন'}
                </h4>
                <button type="button" id="admin-rev-modal-close" class="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]">
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
              <form id="admin-review-form" class="space-y-3 text-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="adm-rev-name" class="text-[var(--theme-text)] font-semibold block mb-1">ক্রেতার নাম</label>
                    <input id="adm-rev-name" type="text" required value="${escapeHtml(d.name)}" placeholder="তানভীর আহমেদ" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-rev-city" class="text-[var(--theme-text)] font-semibold block mb-1">শহর / এলাকা</label>
                    <input id="adm-rev-city" type="text" value="${escapeHtml(d.city)}" placeholder="বনানী, ঢাকা" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div class="sm:col-span-2">
                    <label for="adm-rev-model" class="text-[var(--theme-text)] font-semibold block mb-1">ঘড়ির মডেল</label>
                    <input id="adm-rev-model" list="adm-watch-titles-list" type="text" required value="${escapeHtml(d.watchModel)}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                    <datalist id="adm-watch-titles-list">
                      ${state.watches.map((w) => `<option value="${escapeHtml(w.title)}"></option>`).join('')}
                    </datalist>
                  </div>
                  <div>
                    <label for="adm-rev-rating" class="text-[var(--theme-text)] font-semibold block mb-1">স্টার রেটিং (১–৫)</label>
                    <select id="adm-rev-rating" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-accent)] font-bold focus:outline-none focus:border-[var(--theme-accent)]">
                      ${[5, 4, 3, 2, 1].map((n) => `<option value="${n}" ${Number(d.rating) === n ? 'selected' : ''}>${toBanglaDigits(n)} স্টার (${n}★)</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div>
                  <label for="adm-rev-date" class="text-[var(--theme-text)] font-semibold block mb-1">তারিখ লেবেল (Review Date Label)</label>
                  <input id="adm-rev-date" type="text" value="${escapeHtml(d.date)}" placeholder="এইমাত্র / ২ দিন আগে" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                </div>
                <div>
                  <label for="adm-rev-comment" class="text-[var(--theme-text)] font-semibold block mb-1">মতামত / রিভিউ টেক্সট</label>
                  <textarea id="adm-rev-comment" rows="3" required class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml(d.comment)}</textarea>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--theme-border-subtle)]">
                  <label class="inline-flex items-center gap-2 cursor-pointer text-[var(--theme-text)] font-semibold">
                    <input id="adm-rev-verified" type="checkbox" ${d.verified ? 'checked' : ''} class="w-4 h-4 accent-[var(--theme-accent)] rounded" />
                    <span>ভেরিফাইড ক্রেতা ব্যাজ (Verified Buyer)</span>
                  </label>
                  <div class="flex items-center gap-2">
                    <button type="button" id="admin-rev-modal-cancel" class="px-4 py-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] font-semibold">বাতিল</button>
                    <button type="submit" ${state.adminSavingAction ? 'disabled' : ''} class="btn-champagne-gold px-5 py-2 rounded-xl font-bold disabled:opacity-60">
                      ${state.adminSavingAction ? 'সংরক্ষণ হচ্ছে...' : rm.mode === 'edit' ? 'আপডেট করুন' : 'রিভিউ প্রকাশ করুন'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        `;
      }

      if (state.adminPromoModal) {
        const pm = state.adminPromoModal;
        const d = pm.draft;
        return `
          <div id="admin-submodal-backdrop" class="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[var(--theme-backdrop)] backdrop-blur-sm overflow-y-auto">
            <div class="w-full max-w-lg rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] p-5 sm:p-6 shadow-2xl space-y-4 my-auto">
              <div class="flex items-center justify-between pb-3 border-b border-[var(--theme-border-subtle)]">
                <div>
                  <h4 class="text-sm font-bold text-[var(--theme-text)]">
                    ${pm.mode === 'edit' ? `প্রমো কোড এডিট: ${escapeHtml(d.code)}` : 'নতুন প্রমো কোড তৈরি করুন'}
                  </h4>
                  <p class="text-[11px] text-[var(--theme-text-muted)]">চেকআউটে কাস্টমার এই কোড ব্যবহার করলে তাৎক্ষণিক ডিসকাউন্ট পাবে</p>
                </div>
                <button type="button" id="admin-promo-modal-close" class="p-1.5 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]">
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
              <form id="admin-promo-form" class="space-y-3 text-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label for="adm-promo-code" class="text-[var(--theme-text)] font-semibold block mb-1">প্রমো কোড নাম (Code)</label>
                    <input id="adm-promo-code" type="text" required value="${escapeHtml(d.code)}" placeholder="EID20 / VIP500" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-accent)] font-mono uppercase font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-promo-type" class="text-[var(--theme-text)] font-semibold block mb-1">ডিসকাউন্ট ধরন (Type)</label>
                    <select id="adm-promo-type" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]">
                      <option value="percent" ${d.discountType === 'percent' ? 'selected' : ''}>শতাংশ (% Percent)</option>
                      <option value="fixed" ${d.discountType === 'fixed' ? 'selected' : ''}>নির্দিষ্ট টাকা (৳ BDT Fixed)</option>
                    </select>
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label for="adm-promo-value" class="text-[var(--theme-text)] font-semibold block mb-1">ডিসকাউন্ট পরিমাণ</label>
                    <input id="adm-promo-value" type="number" min="1" required value="${Number(d.discountValue) || 10}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-success-text)] font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-promo-min" class="text-[var(--theme-text)] font-semibold block mb-1">ন্যূনতম অর্ডার (৳)</label>
                    <input id="adm-promo-min" type="number" min="0" value="${Number(d.minOrderAmount) || 0}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                  <div>
                    <label for="adm-promo-limit" class="text-[var(--theme-text)] font-semibold block mb-1">ব্যবহারের সীমা (ঐচ্ছিক)</label>
                    <input id="adm-promo-limit" type="number" min="1" placeholder="সীমাহীন" value="${d.usageLimit !== null && d.usageLimit !== undefined ? Number(d.usageLimit) : ''}" class="w-full px-3 py-2 bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                  </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--theme-border-subtle)]">
                  <label class="inline-flex items-center gap-2 cursor-pointer text-[var(--theme-text)] font-semibold">
                    <input id="adm-promo-active" type="checkbox" ${d.active ? 'checked' : ''} class="w-4 h-4 accent-[var(--theme-accent)] rounded" />
                    <span>কোডটি সক্রিয় রাখুন (Active)</span>
                  </label>
                  <div class="flex items-center gap-2">
                    <button type="button" id="admin-promo-modal-cancel" class="px-4 py-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] font-semibold">বাতিল</button>
                    <button type="submit" ${state.adminSavingAction ? 'disabled' : ''} class="btn-champagne-gold px-5 py-2 rounded-xl font-bold disabled:opacity-60">
                      ${state.adminSavingAction ? 'সংরক্ষণ হচ্ছে...' : pm.mode === 'edit' ? 'আপডেট করুন' : 'কোড সংরক্ষণ করুন'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        `;
      }

      return '';
    };

    root.innerHTML = `
      <div id="admin-backdrop" class="fixed inset-0 z-[60] flex items-start justify-center p-2.5 sm:p-5 bg-[var(--theme-backdrop)] backdrop-blur-md overflow-y-auto">
        <div class="glass-panel relative w-full max-w-6xl rounded-3xl my-auto overflow-hidden flex flex-col max-h-[94vh] border border-[var(--theme-border)]">
          <div class="p-3.5 sm:p-5 bg-[var(--theme-surface)] border-b border-[var(--theme-border-subtle)] flex items-start sm:items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="p-2 rounded-xl bg-[var(--theme-accent-10)] border border-[var(--theme-border-subtle)] text-[var(--theme-accent)] shrink-0">
                <i data-lucide="${state.adminAuthenticated ? 'unlock' : 'lock'}" class="w-4 h-4 sm:w-5 sm:h-5"></i>
              </div>
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <h3 class="text-xs sm:text-base font-bold text-[var(--theme-text)] uppercase tracking-wider font-['Outfit',sans-serif] leading-tight">${escapeHtml(getStoreTitle())} · Admin Dashboard</h3>
                  ${state.adminAuthenticated ? '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-[var(--theme-success-text)] border border-emerald-500/40 whitespace-nowrap">Live Supabase Sync</span>' : ''}
                  ${
                    state.adminAuthenticated && pendingOrdersCount > 0
                      ? `<button type="button" data-jump-alert="orders" class="px-2 py-0.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-extrabold flex items-center gap-1 shadow animate-pulse whitespace-nowrap">
                           <i data-lucide="bell" class="w-3 h-3"></i>
                           <span>${toBanglaDigits(pendingOrdersCount)} পেন্ডিং অর্ডার</span>
                         </button>`
                      : ''
                  }
                  ${
                    state.adminAuthenticated && unverifiedReviewsCount > 0
                      ? `<button type="button" data-jump-alert="reviews" class="px-2 py-0.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-[10px] font-extrabold flex items-center gap-1 shadow whitespace-nowrap">
                           <i data-lucide="message-square" class="w-3 h-3"></i>
                           <span>${toBanglaDigits(unverifiedReviewsCount)} নতুন রিভিউ</span>
                         </button>`
                      : ''
                  }
                </div>
                <p class="text-[10px] sm:text-[11px] text-[var(--theme-text-muted)] mt-0.5">${state.adminAuthenticated && state.adminUserEmail ? `Signed in as ${escapeHtml(state.adminUserEmail)} · Full E-Commerce Control` : 'Authorized Personnel Only · Supabase Auth'}</p>
              </div>
            </div>
            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              ${
                state.adminAuthenticated
                  ? `<button id="admin-sound-toggle-btn" type="button" class="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
                       state.adminSoundEnabled
                         ? 'bg-emerald-500/15 border-emerald-500/40 text-[var(--theme-success-text)]'
                         : 'bg-[var(--theme-bg)] border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)]'
                     }" title="নতুন অর্ডার ও রিভিউর অ্যালার্ট সাউন্ড">
                       <i data-lucide="${state.adminSoundEnabled ? 'volume-2' : 'volume-x'}" class="w-3.5 h-3.5"></i>
                       <span class="hidden sm:inline">${state.adminSoundEnabled ? 'Sound ON' : 'Sound OFF'}</span>
                     </button>
                     <button id="admin-refresh-cloud-btn" type="button" class="px-2.5 sm:px-3 py-1.5 rounded-lg bg-[var(--theme-bg)] hover:bg-[var(--theme-surface-elevated)] text-[var(--theme-accent)] text-xs font-semibold flex items-center gap-1.5 border border-[var(--theme-border-subtle)] transition-colors" title="ডাটাবেস রিফ্রেশ করুন">
                       <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
                       <span class="hidden sm:inline">রিফ্রেশ</span>
                     </button>
                     <button id="admin-logout-btn" type="button" class="px-2.5 sm:px-3 py-1.5 rounded-lg bg-[var(--theme-bg)] hover:bg-[var(--theme-surface-elevated)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] text-xs font-semibold flex items-center gap-1.5 border border-[var(--theme-border-subtle)] transition-colors" title="সাইন আউট করুন">
                       <i data-lucide="log-out" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                       <span class="hidden sm:inline">সাইন আউট</span>
                     </button>`
                  : ''
              }
              <button id="admin-close-top" type="button" class="p-1.5 sm:p-2 rounded-lg text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)] transition-colors" aria-label="Close Admin Panel">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>
          </div>

          ${
            !state.adminAuthenticated
              ? `
            <div class="p-8 sm:p-12 text-center max-w-md mx-auto my-auto space-y-6">
              <div class="w-16 h-16 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] flex items-center justify-center text-[var(--theme-accent)] mx-auto shadow-lg">
                <i data-lucide="shield-check" class="w-8 h-8"></i>
              </div>
              <div>
                <h4 class="text-xl font-bold text-[var(--theme-text)] font-['Outfit',sans-serif]">Admin Panel Login</h4>
                <p class="text-xs text-[var(--theme-text-muted)] mt-1">
                  অর্ডার ম্যানেজমেন্ট, ঘড়ির ইনভেন্টরি, কাস্টমার রিভিউ মডারেশন এবং ওয়েবসাইট সেটিংস নিয়ন্ত্রণ করতে আপনার Supabase অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।
                </p>
              </div>
              ${
                state.adminAuthError
                  ? `<div class="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-[var(--theme-danger-text)] text-xs flex items-center gap-2 text-left"><i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i><span>${escapeHtml(state.adminAuthError)}</span></div>`
                  : ''
              }
              <form id="admin-login-form" class="space-y-3.5 text-left">
                <div>
                  <label for="admin-email-input" class="text-[11px] font-semibold text-[var(--theme-text-muted)] block mb-1">অ্যাডমিন ইমেইল (Admin Email)</label>
                  <input id="admin-email-input" type="email" required autocomplete="email" placeholder="admin@bdwatchshop.com" value="${escapeHtml(state.adminEmailInput)}" class="w-full px-4 py-3 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]" />
                </div>
                <div>
                  <label for="admin-password-input" class="text-[11px] font-semibold text-[var(--theme-text-muted)] block mb-1">পাসওয়ার্ড (Password)</label>
                  <input id="admin-password-input" type="password" required autocomplete="current-password" placeholder="অ্যাডমিন পাসওয়ার্ড লিখুন..." value="${escapeHtml(state.adminPasswordInput)}" class="w-full px-4 py-3 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-sm text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]" />
                </div>
                <button type="submit" ${state.adminAuthLoading ? 'disabled' : ''} class="btn-champagne-gold w-full py-3 font-bold rounded-xl text-xs tracking-wide transition-all disabled:opacity-70">
                  ${state.adminAuthLoading ? 'যাচাই করা হচ্ছে...' : 'ম্যানেজমেন্ট কনসোল খুলুন'}
                </button>
              </form>
            </div>
          `
              : `
            <div class="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4">
              <!-- Top Summary Analytics Cards -->
              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                <div class="p-3 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] space-y-1">
                  <div class="flex items-center justify-between text-[var(--theme-text-muted)]">
                    <span class="text-[10px] font-semibold">মোট অর্ডার</span>
                    <i data-lucide="shopping-bag" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                  </div>
                  <span class="text-lg font-extrabold text-[var(--theme-text)] block tabular-nums">${totalOrdersCount} টি</span>
                </div>
                <div class="p-3 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] space-y-1">
                  <div class="flex items-center justify-between text-[var(--theme-text-muted)]">
                    <span class="text-[10px] font-semibold">পেন্ডিং অর্ডার</span>
                    <i data-lucide="clock" class="w-3.5 h-3.5 text-[var(--theme-warning-text)]"></i>
                  </div>
                  <span class="text-lg font-extrabold text-[var(--theme-warning-text)] block tabular-nums">${pendingOrdersCount} টি</span>
                </div>
                <div class="p-3 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] space-y-1">
                  <div class="flex items-center justify-between text-[var(--theme-text-muted)]">
                    <span class="text-[10px] font-semibold">ডেলিভার্ড</span>
                    <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-[var(--theme-success-text)]"></i>
                  </div>
                  <span class="text-lg font-extrabold text-[var(--theme-success-text)] block tabular-nums">${deliveredOrdersCount} টি</span>
                </div>
                <div class="p-3 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] space-y-1">
                  <div class="flex items-center justify-between text-[var(--theme-text-muted)]">
                    <span class="text-[10px] font-semibold">মোট রেভিনিউ</span>
                    <i data-lucide="wallet" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                  </div>
                  <span class="text-lg font-extrabold text-[var(--theme-accent)] block tabular-nums font-['Outfit',sans-serif] truncate">${formatBDT(totalRevenueBdt)}</span>
                </div>
                <div class="p-3 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] space-y-1">
                  <div class="flex items-center justify-between text-[var(--theme-text-muted)]">
                    <span class="text-[10px] font-semibold">মোট ঘড়ি</span>
                    <i data-lucide="watch" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                  </div>
                  <span class="text-lg font-extrabold text-[var(--theme-text)] block tabular-nums">${totalProductsCount} টি</span>
                </div>
                <div class="p-3 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] space-y-1">
                  <div class="flex items-center justify-between text-[var(--theme-text-muted)]">
                    <span class="text-[10px] font-semibold">মোট রিভিউ</span>
                    <i data-lucide="star" class="w-3.5 h-3.5 text-[var(--theme-accent)]"></i>
                  </div>
                  <span class="text-lg font-extrabold text-[var(--theme-text)] block tabular-nums">${totalReviewsCount} টি</span>
                </div>
              </div>

              <!-- Navigation Tabs -->
              <div class="flex flex-wrap items-center gap-1.5 sm:gap-2 border-b border-[var(--theme-border-subtle)] pb-2.5 text-[11px] sm:text-xs">
                <button type="button" data-admin-tab="orders" class="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${state.adminActiveTab === 'orders' ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]'}">
                  <i data-lucide="truck" class="w-3.5 h-3.5"></i>
                  <span>অর্ডার (${totalOrdersCount})</span>
                  ${pendingOrdersCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold leading-none">${pendingOrdersCount}</span>` : ''}
                </button>
                <button type="button" data-admin-tab="inventory" class="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${state.adminActiveTab === 'inventory' ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]'}">
                  <i data-lucide="watch" class="w-3.5 h-3.5"></i><span>ঘড়ি ও ইনভেন্টরি (${totalProductsCount})</span>
                </button>
                <button type="button" data-admin-tab="reviews" class="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${state.adminActiveTab === 'reviews' ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]'}">
                  <i data-lucide="message-square" class="w-3.5 h-3.5"></i>
                  <span>রিভিউ মডারেশন (${totalReviewsCount})</span>
                  ${unverifiedReviewsCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-extrabold leading-none">${unverifiedReviewsCount}</span>` : ''}
                </button>
                <button type="button" data-admin-tab="promos" class="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${state.adminActiveTab === 'promos' ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]'}">
                  <i data-lucide="tag" class="w-3.5 h-3.5"></i><span>প্রমো কোড (${activePromosCount}/${state.promoCodes.length})</span>
                </button>
                <button type="button" data-admin-tab="analytics" class="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${state.adminActiveTab === 'analytics' ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]'}">
                  <i data-lucide="bar-chart-3" class="w-3.5 h-3.5"></i><span>টাচ অ্যানালিটিক্স (${totalTouchesCount})</span>
                </button>
                <button type="button" data-admin-tab="settings" class="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${state.adminActiveTab === 'settings' ? 'bg-[var(--theme-accent-15)] text-[var(--theme-accent)] border border-[var(--theme-border)]' : 'text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] hover:bg-[var(--theme-bg)]'}">
                  <i data-lucide="sliders" class="w-3.5 h-3.5"></i><span>ওয়েবসাইট সেটিংস &amp; SEO</span>
                </button>
              </div>

              ${
                state.adminActiveTab === 'orders'
                  ? `
                <div class="space-y-3">
                  <div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
                    <div class="relative flex-1">
                      <input id="admin-order-search" type="text" value="${escapeHtml(state.adminOrderSearch)}" placeholder="অর্ডার কোড, ক্রেতার নাম, ফোন, ঠিকানা বা ঘড়ির মডেল খুঁজুন..." class="w-full pl-9 pr-3 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]" />
                      <i data-lucide="search" class="w-3.5 h-3.5 text-[var(--theme-accent)] absolute left-3 top-2.5 pointer-events-none"></i>
                    </div>
                    <select id="admin-order-status-filter" class="px-3 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] font-semibold focus:outline-none focus:border-[var(--theme-accent)]">
                      <option value="all" ${state.adminOrderStatusFilter === 'all' ? 'selected' : ''}>সকল স্ট্যাটাস</option>
                      ${['Order Placed', 'Verified', 'Packed', 'Out for Delivery', 'Delivered']
                        .map((s) => `<option value="${s}" ${state.adminOrderStatusFilter === s ? 'selected' : ''}>${escapeHtml(getStatusBn(s))}</option>`)
                        .join('')}
                    </select>
                  </div>

                  <div class="overflow-x-auto rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bg-90)]">
                    <table class="w-full text-left text-xs">
                      <thead>
                        <tr class="border-b border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] text-[11px] bg-[var(--theme-surface)]">
                          <th class="p-3.5">অর্ডার / সিরিয়াল / তারিখ</th>
                          <th class="p-3.5">গ্রাহক, ফোন ও ঠিকানা</th>
                          <th class="p-3.5">ঘড়ি ও পরিমাণ</th>
                          <th class="p-3.5">সর্বমোট (COD)</th>
                          <th class="p-3.5">স্ট্যাটাস আপডেট</th>
                          <th class="p-3.5 text-right">এডিট / ডিলিট</th>
                        </tr>
                      </thead>
                      <tbody id="admin-orders-tbody" class="divide-y divide-[var(--theme-border-subtle)] text-[var(--theme-text)]">
                        ${renderOrdersRowsHtml()}
                      </tbody>
                    </table>
                  </div>
                </div>
              `
                  : state.adminActiveTab === 'inventory'
                  ? `
                <div class="space-y-3">
                  <div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
                    <div class="relative flex-1">
                      <input id="admin-product-search" type="text" value="${escapeHtml(state.adminProductSearch)}" placeholder="ঘড়ির নাম, ক্যাটাগরি বা মুভমেন্ট খুঁজুন..." class="w-full pl-9 pr-3 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]" />
                      <i data-lucide="search" class="w-3.5 h-3.5 text-[var(--theme-accent)] absolute left-3 top-2.5 pointer-events-none"></i>
                    </div>
                    <div class="flex items-center gap-2">
                      <select id="admin-product-status-filter" class="px-3 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] font-semibold focus:outline-none focus:border-[var(--theme-accent)]">
                        <option value="all" ${state.adminProductStatusFilter === 'all' ? 'selected' : ''}>সকল স্টক অবস্থা</option>
                        <option value="In Stock" ${state.adminProductStatusFilter === 'In Stock' ? 'selected' : ''}>ইন স্টক</option>
                        <option value="Few Left" ${state.adminProductStatusFilter === 'Few Left' ? 'selected' : ''}>স্টক সীমিত</option>
                        <option value="Limited Edition" ${state.adminProductStatusFilter === 'Limited Edition' ? 'selected' : ''}>লিমিটেড এডিশন</option>
                        <option value="Out of Stock" ${state.adminProductStatusFilter === 'Out of Stock' ? 'selected' : ''}>স্টক শেষ</option>
                      </select>
                      <button type="button" id="admin-open-add-product-btn" class="btn-champagne-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0">
                        <i data-lucide="plus" class="w-4 h-4"></i>
                        <span>নতুন ঘড়ি যোগ করুন</span>
                      </button>
                    </div>
                  </div>

                  <div class="overflow-x-auto rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bg-90)]">
                    <table class="w-full text-left text-xs">
                      <thead>
                        <tr class="border-b border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] text-[11px] bg-[var(--theme-surface)]">
                          <th class="p-3.5">ঘড়ির মডেল ও বিবরণ</th>
                          <th class="p-3.5">ক্যাটাগরি</th>
                          <th class="p-3.5">মূল্য ও ডিসকাউন্ট</th>
                          <th class="p-3.5">স্টক</th>
                          <th class="p-3.5">অবস্থা</th>
                          <th class="p-3.5 text-right">এডিট / ডিলিট</th>
                        </tr>
                      </thead>
                      <tbody id="admin-products-tbody" class="divide-y divide-[var(--theme-border-subtle)] text-[var(--theme-text)]">
                        ${renderProductsRowsHtml()}
                      </tbody>
                    </table>
                  </div>
                </div>
              `
                  : state.adminActiveTab === 'reviews'
                  ? `
                <div class="space-y-3">
                  <div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
                    <div class="relative flex-1">
                      <input id="admin-review-search" type="text" value="${escapeHtml(state.adminReviewSearch)}" placeholder="ক্রেতার নাম, শহর, ঘড়ির মডেল বা মতামত খুঁজুন..." class="w-full pl-9 pr-3 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)]" />
                      <i data-lucide="search" class="w-3.5 h-3.5 text-[var(--theme-accent)] absolute left-3 top-2.5 pointer-events-none"></i>
                    </div>
                    <div class="flex items-center gap-2">
                      <select id="admin-review-filter" class="px-3 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] font-semibold focus:outline-none focus:border-[var(--theme-accent)]">
                        <option value="all" ${state.adminReviewFilter === 'all' ? 'selected' : ''}>সকল রিভিউ</option>
                        <option value="verified" ${state.adminReviewFilter === 'verified' ? 'selected' : ''}>ভেরিফাইড ব্যাজ</option>
                        <option value="unverified" ${state.adminReviewFilter === 'unverified' ? 'selected' : ''}>অপেক্ষমাণ (Unverified)</option>
                      </select>
                      <button type="button" id="admin-open-add-review-btn" class="btn-champagne-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0">
                        <i data-lucide="plus" class="w-4 h-4"></i>
                        <span>নতুন রিভিউ যোগ করুন</span>
                      </button>
                    </div>
                  </div>
                  <div id="admin-reviews-container">
                    ${renderReviewsCardsHtml()}
                  </div>
                </div>
              `
                  : state.adminActiveTab === 'promos'
                  ? `
                <div class="space-y-3">
                  <div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
                    <div class="relative flex-1">
                      <input id="admin-promo-search" type="text" value="${escapeHtml(state.adminPromoSearch)}" placeholder="প্রমো কোড সার্চ করুন (যেমন: AURA10, EID20)..." class="w-full pl-9 pr-3 py-2 bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] rounded-xl text-xs text-[var(--theme-text)] placeholder-[var(--theme-text-muted)] focus:outline-none focus:border-[var(--theme-accent)] uppercase font-mono" />
                      <i data-lucide="search" class="w-3.5 h-3.5 text-[var(--theme-accent)] absolute left-3 top-2.5 pointer-events-none"></i>
                    </div>
                    <button type="button" id="admin-open-add-promo-btn" class="btn-champagne-gold px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0">
                      <i data-lucide="plus" class="w-4 h-4"></i>
                      <span>নতুন প্রমো কোড যোগ করুন</span>
                    </button>
                  </div>

                  <div class="overflow-x-auto rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bg-90)]">
                    <table class="w-full text-left text-xs">
                      <thead>
                        <tr class="border-b border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] text-[11px] bg-[var(--theme-surface)]">
                          <th class="p-3.5">কোড নাম</th>
                          <th class="p-3.5">ডিসকাউন্ট ধরন ও মান</th>
                          <th class="p-3.5">ন্যূনতম অর্ডার</th>
                          <th class="p-3.5">ব্যবহার / সীমা</th>
                          <th class="p-3.5">স্ট্যাটাস</th>
                          <th class="p-3.5 text-right">এডিট / ডিলিট</th>
                        </tr>
                      </thead>
                      <tbody id="admin-promos-tbody" class="divide-y divide-[var(--theme-border-subtle)] text-[var(--theme-text)]">
                        ${renderPromosRowsHtml()}
                      </tbody>
                    </table>
                  </div>
                </div>
              `
                  : state.adminActiveTab === 'analytics'
                  ? (() => {
                      const stats = buildWatchAnalytics();
                      return `
                        <div class="space-y-4">
                          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                              <h4 class="text-sm font-bold text-[var(--theme-text)] flex items-center gap-2">
                                <i data-lucide="bar-chart-3" class="w-4 h-4 text-[var(--theme-accent)]"></i>
                                <span>গ্রাহক টাচ ও রিপিট-ভিজিট অ্যানালিটিক্স</span>
                              </h4>
                              <p class="text-[11px] text-[var(--theme-text-muted)] mt-0.5">কোন ঘড়িতে ক্রেতারা সবচেয়ে বেশি ক্লিক করেছেন ও কতবার ফিরে এসেছেন (মোট ${toBanglaDigits(stats.totalUniqueVisitors)} ইউনিক ভিজিটর)</p>
                            </div>
                            <button type="button" id="admin-clear-analytics-btn" class="px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500 hover:text-white text-[var(--theme-danger-text)] border border-rose-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-center">
                              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                              <span>অ্যানালিটিক্স লগ রিসেট করুন</span>
                            </button>
                          </div>

                          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                            <div class="p-4 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] space-y-1.5">
                              <span class="text-[10px] font-bold uppercase tracking-wider text-[var(--theme-accent)] flex items-center gap-1.5">
                                <i data-lucide="award" class="w-3.5 h-3.5"></i>
                                <span>#1 সর্বাধিক টাচ করা ঘড়ি (Most Touched Watch)</span>
                              </span>
                              ${
                                stats.topTouched
                                  ? `<p class="text-sm font-extrabold text-[var(--theme-text)]">${escapeHtml(stats.topTouched.watchTitle)}</p>
                                     <p class="text-xs text-[var(--theme-text-muted)]">মোট টাচ: <strong class="text-[var(--theme-accent)]">${toBanglaDigits(stats.topTouched.totalTouches)}</strong> · ইউনিক ভিজিটর: <strong>${toBanglaDigits(stats.topTouched.uniqueVisitors)}</strong></p>`
                                  : `<p class="text-xs text-[var(--theme-text-muted)]">এখনও কোনো প্রোডাক্ট টাচ রেকর্ড হয়নি।</p>`
                              }
                            </div>
                            <div class="p-4 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] space-y-1.5">
                              <span class="text-[10px] font-bold uppercase tracking-wider text-[var(--theme-success-text)] flex items-center gap-1.5">
                                <i data-lucide="repeat" class="w-3.5 h-3.5"></i>
                                <span>#1 সর্বাধিক ফিরে আসা ঘড়ি (Most Returned-To Watch)</span>
                              </span>
                              ${
                                stats.topReturned
                                  ? `<p class="text-sm font-extrabold text-[var(--theme-text)]">${escapeHtml(stats.topReturned.watchTitle)}</p>
                                     <p class="text-xs text-[var(--theme-text-muted)]">পুনরায় ফিরে আসা (Repeat Returns): <strong class="text-[var(--theme-success-text)]">${toBanglaDigits(stats.topReturned.revisits)}</strong> · মোট টাচ: <strong>${toBanglaDigits(stats.topReturned.totalTouches)}</strong></p>`
                                  : `<p class="text-xs text-[var(--theme-text-muted)]">এখনও কোনো রিপিট-ভিজিট রেকর্ড হয়নি।</p>`
                              }
                            </div>
                          </div>

                          <div class="overflow-x-auto rounded-2xl border border-[var(--theme-border-subtle)] bg-[var(--theme-bg-90)]">
                            <table class="w-full text-left text-xs">
                              <thead>
                                <tr class="border-b border-[var(--theme-border-subtle)] text-[var(--theme-text-muted)] text-[11px] bg-[var(--theme-surface)]">
                                  <th class="p-3.5">ঘড়ির মডেল</th>
                                  <th class="p-3.5 text-center">মোট টাচ / ক্লিক (Total Touches)</th>
                                  <th class="p-3.5 text-center">পুনরায় ফিরে আসা (Repeat Returns)</th>
                                  <th class="p-3.5 text-center">ইউনিক ভিজিটর (Unique Visitors)</th>
                                </tr>
                              </thead>
                              <tbody class="divide-y divide-[var(--theme-border-subtle)] text-[var(--theme-text)]">
                                ${stats.rows
                                  .map(
                                    (r) => `
                                  <tr class="hover:bg-[var(--theme-surface-elevated)] transition-colors">
                                    <td class="p-3.5 font-bold">${escapeHtml(r.watchTitle)}</td>
                                    <td class="p-3.5 text-center font-extrabold text-[var(--theme-accent)] tabular-nums">${toBanglaDigits(r.totalTouches)}</td>
                                    <td class="p-3.5 text-center font-bold text-[var(--theme-success-text)] tabular-nums">${toBanglaDigits(r.revisits)}</td>
                                    <td class="p-3.5 text-center font-semibold tabular-nums">${toBanglaDigits(r.uniqueVisitors)}</td>
                                  </tr>
                                `
                                  )
                                  .join('')}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      `;
                    })()
                  : (() => {
                      const draft = state.adminSettingsDraft || { ...state.siteSettings };
                      const activeThemeId = normalizeThemeId(draft.activeTheme || state.siteSettings.activeTheme);
                      const activeThemeObj = getThemeDefinition(activeThemeId);
                      const health = evaluateSeoHealth(draft);
                      const kwList = parseKeywordsList(draft.keywords);
                      const titleBadgeCls =
                        health.titleStatus === 'optimal'
                          ? 'theme-status-success'
                          : 'theme-status-warning';
                      const descBadgeCls =
                        health.descriptionStatus === 'optimal'
                          ? 'theme-status-success'
                          : 'theme-status-warning';
                      const previewUrl = (window.location.origin + window.location.pathname).replace(/^https?:\/\//, '');
                      return `
                        <div class="space-y-4 text-xs">
                          ${
                            state.adminSeoFeedback
                              ? `<div class="p-3 rounded-xl border theme-status-success text-xs flex items-center gap-2"><i data-lucide="check-circle-2" class="w-4 h-4 shrink-0"></i><span>${escapeHtml(state.adminSeoFeedback)}</span></div>`
                              : ''
                          }

                          <!-- Full-Website Multi-Color Theme Switcher (#1 to #10) -->
                          <div class="p-4 sm:p-5 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border)] space-y-3.5">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[var(--theme-border-subtle)]">
                              <div>
                                <h4 class="text-sm font-bold text-[var(--theme-text)] flex items-center gap-2">
                                  <i data-lucide="palette" class="w-4 h-4 text-[var(--theme-accent)]"></i>
                                  <span>সম্পূর্ণ ওয়েবসাইট কালার থিম সিস্টেম (#1 – #10)</span>
                                </h4>
                                <p class="text-[11px] text-[var(--theme-text-muted)] mt-0.5">
                                  যেকোনো থিমে ক্লিক করলে ব্যাকগ্রাউন্ড, কার্ড, হেডার, ফুটার, টেক্সট ও বাটনসহ পুরো ওয়েবসাইট লাইভ পরিবর্তিত হয়ে Supabase-এ সংরক্ষিত হবে।
                                </p>
                              </div>
                              <span class="px-2.5 py-1 rounded-lg bg-[var(--theme-accent-15)] border border-[var(--theme-border)] text-[var(--theme-accent)] text-[11px] font-bold whitespace-nowrap self-start sm:self-center">
                                সক্রিয়: ${escapeHtml(activeThemeObj.id)} · ${escapeHtml(activeThemeObj.name)}
                              </span>
                            </div>

                            <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                              ${WEBSITE_THEMES.map((t) => {
                                const isSel = t.id === activeThemeId;
                                return `
                                  <button
                                    type="button"
                                    data-admin-theme-pick="${escapeHtml(t.id)}"
                                    class="group relative text-left p-2.5 rounded-xl border transition-all flex flex-col gap-2 cursor-pointer ${
                                      isSel
                                        ? 'border-[var(--theme-accent)] ring-2 ring-[var(--theme-accent)] bg-[var(--theme-surface-elevated)] shadow-md'
                                        : 'border-[var(--theme-border-subtle)] bg-[var(--theme-surface)] hover:border-[var(--theme-accent)]'
                                    }"
                                    aria-label="থিম ${escapeHtml(t.id)} ${escapeHtml(t.name)} চালু করুন"
                                  >
                                    <div class="flex items-center justify-between gap-1.5">
                                      <span class="px-1.5 py-0.5 rounded text-[11px] font-extrabold font-mono" style="background:${t.accent};color:${t.accentContrast};">
                                        ${escapeHtml(t.id)}
                                      </span>
                                      ${
                                        isSel
                                          ? '<span class="text-[10px] font-bold text-[var(--theme-accent)] flex items-center gap-0.5"><i data-lucide="check" class="w-3 h-3"></i>সক্রিয়</span>'
                                          : `<span class="text-[9px] font-semibold text-[var(--theme-text-muted)]">${t.mode === 'light' ? 'Light' : 'Dark'}</span>`
                                      }
                                    </div>
                                    <div class="w-full h-9 rounded-lg overflow-hidden border flex flex-col justify-between p-1.5" style="background:${t.bg};border-color:${t.border};">
                                      <div class="flex items-center justify-between gap-1">
                                        <span class="h-1.5 w-8 rounded-full" style="background:${t.text};opacity:0.85;"></span>
                                        <span class="h-2 w-4 rounded-sm" style="background:${t.accent};"></span>
                                      </div>
                                      <div class="rounded px-1.5 py-1 flex items-center justify-between" style="background:${t.surface};border:1px solid ${t.border};">
                                        <span class="h-1 w-6 rounded-full" style="background:${t.textMuted};opacity:0.75;"></span>
                                        <span class="w-2 h-2 rounded-full" style="background:${t.accent};"></span>
                                      </div>
                                    </div>
                                    <div class="min-w-0">
                                      <span class="text-[11px] font-bold text-[var(--theme-text)] block truncate">${escapeHtml(t.name)}</span>
                                      <span class="text-[9px] text-[var(--theme-text-muted)] block truncate">${escapeHtml(t.nameBn)}</span>
                                    </div>
                                  </button>
                                `;
                              }).join('')}
                            </div>
                          </div>

                        <form id="admin-settings-form" class="space-y-4 text-xs">
                          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div class="lg:col-span-7 space-y-4">
                              <!-- Storefront Identity, Hero & Contact -->
                              <div class="p-4 sm:p-5 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-3">
                                <h4 class="text-sm font-bold text-[var(--theme-text)] flex items-center gap-2 pb-2 border-b border-[var(--theme-border-subtle)]">
                                  <i data-lucide="megaphone" class="w-4 h-4 text-[var(--theme-accent)]"></i>
                                  <span>স্টোরের নাম, হিরো সেকশন ও যোগাযোগ তথ্য</span>
                                </h4>
                                <div>
                                  <label for="adm-set-store-title" class="text-[var(--theme-text)] font-semibold block mb-1">স্টোর ব্র্যান্ড নাম (Store Title)</label>
                                  <input id="adm-set-store-title" type="text" required value="${escapeHtml(draft.storeTitle || DEFAULT_SITE_SETTINGS.storeTitle)}" class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                                </div>
                                <div>
                                  <label for="adm-set-announcement" class="text-[var(--theme-text)] font-semibold block mb-1">টপ অ্যানাউন্সমেন্ট ব্যানার টেক্সট</label>
                                  <input id="adm-set-announcement" type="text" required value="${escapeHtml(draft.announcementText)}" class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                                </div>
                                <div>
                                  <label for="adm-set-hero-headline" class="text-[var(--theme-text)] font-semibold block mb-1">হিরো হেডলাইন (Hero Headline)</label>
                                  <input id="adm-set-hero-headline" type="text" required value="${escapeHtml(draft.heroHeadline || DEFAULT_SITE_SETTINGS.heroHeadline)}" class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                                </div>
                                <div>
                                  <label for="adm-set-hero-subheadline" class="text-[var(--theme-text)] font-semibold block mb-1">হিরো সাব-হেডলাইন (Hero Subheadline)</label>
                                  <textarea id="adm-set-hero-subheadline" rows="2" required class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml(draft.heroSubheadline || DEFAULT_SITE_SETTINGS.heroSubheadline)}</textarea>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  <div>
                                    <label for="adm-set-hotline" class="text-[var(--theme-text)] font-semibold block mb-1">হটলাইন ফোন</label>
                                    <input id="adm-set-hotline" type="text" required value="${escapeHtml(draft.hotlinePhone)}" placeholder="+8801861321806" class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-accent)] font-mono focus:outline-none focus:border-[var(--theme-accent)]" />
                                  </div>
                                  <div>
                                    <label for="adm-set-whatsapp" class="text-[var(--theme-text)] font-semibold block mb-1">হোয়াটসঅ্যাপ নম্বর</label>
                                    <input id="adm-set-whatsapp" type="text" required value="${escapeHtml(draft.whatsappNumber || draft.hotlinePhone)}" placeholder="+8801861321806" class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-success-text)] font-mono focus:outline-none focus:border-[var(--theme-accent)]" />
                                  </div>
                                  <div>
                                    <label for="adm-set-email" class="text-[var(--theme-text)] font-semibold block mb-1">কন্টাক্ট ইমেইল</label>
                                    <input id="adm-set-email" type="email" required value="${escapeHtml(draft.contactEmail)}" class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                                  </div>
                                </div>
                              </div>

                              <!-- Delivery & Promo Settings -->
                              <div class="p-4 sm:p-5 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-3">
                                <div class="flex items-center justify-between pb-2 border-b border-[var(--theme-border-subtle)]">
                                  <h4 class="text-sm font-bold text-[var(--theme-text)] flex items-center gap-2">
                                    <i data-lucide="truck" class="w-4 h-4 text-[var(--theme-accent)]"></i>
                                    <span>ডেলিভারি চার্জ ও ডিফল্ট প্রমো সেটিংস</span>
                                  </h4>
                                  <button type="button" data-admin-tab="promos" class="text-[11px] font-bold text-[var(--theme-accent)] hover:underline">মাল্টি-প্রমো ম্যানেজার →</button>
                                </div>
                                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                  <div>
                                    <label for="adm-set-inside-fee" class="text-[var(--theme-text)] font-semibold block mb-1">সিটির ভেতরে (৳)</label>
                                    <input id="adm-set-inside-fee" type="number" min="0" required value="${Number(draft.insideCityFee) ?? 60}" class="w-full px-3 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                                  </div>
                                  <div>
                                    <label for="adm-set-outside-fee" class="text-[var(--theme-text)] font-semibold block mb-1">সিটির বাইরে (৳)</label>
                                    <input id="adm-set-outside-fee" type="number" min="0" required value="${Number(draft.outsideCityFee) ?? 120}" class="w-full px-3 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                                  </div>
                                  <div>
                                    <label for="adm-set-promo-code" class="text-[var(--theme-text)] font-semibold block mb-1">ফলব্যাক কোড</label>
                                    <input id="adm-set-promo-code" type="text" required value="${escapeHtml(draft.activePromoCode)}" class="w-full px-3 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-accent)] uppercase font-mono font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                                  </div>
                                  <div>
                                    <label for="adm-set-promo-pct" class="text-[var(--theme-text)] font-semibold block mb-1">ডিসকাউন্ট (%)</label>
                                    <input id="adm-set-promo-pct" type="number" min="0" max="90" required value="${Number(draft.promoDiscountPercent) ?? 10}" class="w-full px-3 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-success-text)] font-bold focus:outline-none focus:border-[var(--theme-accent)]" />
                                  </div>
                                </div>
                              </div>

                              <!-- SEO Meta Tags -->
                              <div class="p-4 sm:p-5 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-3">
                                <div class="flex items-center justify-between pb-2 border-b border-[var(--theme-border-subtle)]">
                                  <h4 class="text-sm font-bold text-[var(--theme-text)] flex items-center gap-2">
                                    <i data-lucide="globe" class="w-4 h-4 text-[var(--theme-accent)]"></i>
                                    <span>সাইট-ওয়াইড SEO মেটা ট্যাগ</span>
                                  </h4>
                                  <span class="px-2 py-0.5 rounded bg-[var(--theme-accent-15)] text-[var(--theme-accent)] text-[10px] font-bold">Live &lt;head&gt; Sync</span>
                                </div>
                                <div>
                                  <div class="flex items-center justify-between gap-2 mb-1">
                                    <label for="admin-seo-title" class="text-[var(--theme-text)] font-semibold">পেইজ টাইটেল (SEO Title)</label>
                                    <span id="seo-title-counter" class="px-2 py-0.5 rounded border text-[10px] font-semibold tabular-nums ${titleBadgeCls}">${health.titleLength} অক্ষর</span>
                                  </div>
                                  <input id="admin-seo-title" type="text" required value="${escapeHtml(draft.title)}" class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)]" />
                                </div>
                                <div>
                                  <div class="flex items-center justify-between gap-2 mb-1">
                                    <label for="admin-seo-description" class="text-[var(--theme-text)] font-semibold">মেটা বিবরণ (Meta Description)</label>
                                    <span id="seo-desc-counter" class="px-2 py-0.5 rounded border text-[10px] font-semibold tabular-nums ${descBadgeCls}">${health.descriptionLength} অক্ষর</span>
                                  </div>
                                  <textarea id="admin-seo-description" rows="2" required class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml(draft.description)}</textarea>
                                </div>
                                <div>
                                  <div class="flex items-center justify-between gap-2 mb-1">
                                    <label for="admin-seo-keywords" class="text-[var(--theme-text)] font-semibold">সার্চ কিওয়ার্ডসমূহ (কমা দিয়ে আলাদা)</label>
                                    <span id="seo-keywords-counter" class="px-2 py-0.5 rounded border border-[var(--theme-border-subtle)] bg-[var(--theme-accent-10)] text-[var(--theme-accent)] text-[10px] font-semibold tabular-nums">${health.keywordCount} টি কিওয়ার্ড</span>
                                  </div>
                                  <textarea id="admin-seo-keywords" rows="2" required class="w-full px-3.5 py-2 bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] rounded-xl text-[var(--theme-text)] focus:outline-none focus:border-[var(--theme-accent)] resize-none">${escapeHtml(draft.keywords)}</textarea>
                                </div>
                              </div>
                            </div>

                            <div class="lg:col-span-5 space-y-4">
                              <div class="p-4 sm:p-5 rounded-2xl bg-[var(--theme-bg-90)] border border-[var(--theme-border-subtle)] space-y-2.5">
                                <span class="text-[11px] font-bold uppercase tracking-wider text-[var(--theme-accent)] block">Google Search Snippet Preview</span>
                                <div class="p-3.5 rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] space-y-1.5">
                                  <div class="flex items-center gap-2 text-[11px] text-[var(--theme-text-muted)]">
                                    <span class="w-5 h-5 rounded-full bg-[var(--theme-accent-20)] border border-[var(--theme-border-subtle)] flex items-center justify-center text-[var(--theme-accent)] font-bold text-[10px] shrink-0">A</span>
                                    <div class="min-w-0">
                                      <span class="text-[var(--theme-text)] font-medium block leading-tight">Aura Timepiece Studio</span>
                                      <span class="text-[10px] text-[var(--theme-text-muted)] truncate block">${escapeHtml(previewUrl)}</span>
                                    </div>
                                  </div>
                                  <h5 id="seo-preview-title" class="text-sm font-semibold text-[var(--theme-accent)] leading-snug break-words">${escapeHtml(draft.title)}</h5>
                                  <p id="seo-preview-description" class="text-xs text-[var(--theme-text-muted)] leading-relaxed break-words">${escapeHtml(draft.description)}</p>
                                </div>
                                <div id="seo-preview-keywords" class="flex flex-wrap gap-1.5 pt-2">
                                  ${kwList.map((kw) => `<span class="px-2 py-0.5 rounded-lg bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] text-[var(--theme-accent)] text-[10px] font-medium">${escapeHtml(kw)}</span>`).join('')}
                                </div>
                              </div>

                              <div class="p-4 rounded-2xl bg-[var(--theme-surface)] border border-[var(--theme-border)] space-y-3">
                                <p class="text-[11px] text-[var(--theme-text-muted)] leading-relaxed">
                                  সেটিংস সংরক্ষণ করার সাথে সাথে স্টোরফ্রন্টের হেডার ব্যানার, হটলাইন, কন্টাক্ট ইমেইল, ডেলিভারি চার্জ (৳${toBanglaDigits(draft.insideCityFee)} / ৳${toBanglaDigits(draft.outsideCityFee)}), প্রমো কোড (${escapeHtml(draft.activePromoCode)}) এবং SEO মেটা ট্যাগ লাইভ আপডেট হবে।
                                </p>
                                <div class="flex flex-col sm:flex-row gap-2">
                                  <button id="admin-seo-reset-btn" type="button" class="px-3.5 py-2.5 rounded-xl bg-[var(--theme-bg)] hover:bg-[var(--theme-surface-elevated)] text-[var(--theme-text-muted)] hover:text-[var(--theme-text)] font-semibold border border-[var(--theme-border-subtle)] flex items-center justify-center gap-1.5 transition-colors">
                                    <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
                                    <span>ডিফল্ট রিসেট</span>
                                  </button>
                                  <button id="admin-settings-save-btn" type="submit" ${state.adminSavingAction ? 'disabled' : ''} class="btn-champagne-gold flex-1 px-4 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all disabled:opacity-60">
                                    <i data-lucide="check" class="w-4 h-4"></i>
                                    <span>${state.adminSavingAction ? 'সংরক্ষণ হচ্ছে...' : 'সকল সেটিংস সংরক্ষণ করুন'}</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </form>
                        </div>
                      `;
                    })()
              }
            </div>
          `
          }

          <div class="p-3.5 sm:p-4 bg-[var(--theme-surface)] border-t border-[var(--theme-border-subtle)] flex items-center justify-between text-xs text-[var(--theme-text-muted)]">
            <span>Aura Timepiece Studio E-Commerce Console · Supabase Cloud Sync</span>
            <button id="admin-exit-btn" type="button" class="px-4 py-1.5 rounded-lg bg-[var(--theme-bg)] hover:bg-[var(--theme-surface-elevated)] border border-[var(--theme-border-subtle)] text-[var(--theme-text)] text-xs font-semibold transition-colors">বন্ধ করুন</button>
          </div>
        </div>
        ${renderSubModalsHtml()}
      </div>
    `;

    // ----- Modal Close & Auth -----
    const closeAdmin = () => {
      state.isAdminOpen = false;
      state.adminProductModal = null;
      state.adminOrderModal = null;
      state.adminReviewModal = null;
      state.adminPromoModal = null;
      state.adminConfirmModal = null;
      renderAdminModal();
    };
    document.getElementById('admin-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'admin-backdrop') closeAdmin();
    });
    document.getElementById('admin-close-top')?.addEventListener('click', closeAdmin);
    document.getElementById('admin-exit-btn')?.addEventListener('click', closeAdmin);

    root.querySelectorAll('[data-jump-alert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-jump-alert');
        if (target === 'orders') {
          state.adminActiveTab = 'orders';
          state.adminOrderStatusFilter = 'Order Placed';
        } else if (target === 'reviews') {
          state.adminActiveTab = 'reviews';
          state.adminReviewFilter = 'unverified';
        }
        renderAdminModal();
      });
    });

    document.getElementById('admin-sound-toggle-btn')?.addEventListener('click', () => {
      state.adminSoundEnabled = !state.adminSoundEnabled;
      try {
        localStorage.setItem('ats_admin_sound', JSON.stringify(state.adminSoundEnabled));
      } catch {
        // Ignore storage errors
      }
      if (state.adminSoundEnabled) {
        playAdminAlertChime(true);
        showToast('অ্যালার্ট সাউন্ড চালু করা হয়েছে।');
      } else {
        showToast('অ্যালার্ট সাউন্ড বন্ধ করা হয়েছে।');
      }
      renderAdminModal();
    });

    document.getElementById('admin-refresh-cloud-btn')?.addEventListener('click', async () => {
      showToast('Supabase থেকে সর্বশেষ তথ্য লোড হচ্ছে...');
      await Promise.all([loadCloudStoreData(), refreshAdminProtectedData()]);
      renderAdminModal();
      showToast('ড্যাশবোর্ডের সকল তথ্য রিফ্রেশ হয়েছে।');
    });

    document.getElementById('admin-logout-btn')?.addEventListener('click', async () => {
      try {
        await AuraSupabase.signOutAdmin();
      } catch {
        // Ignore offline signout error
      }
      stopAdminLiveSync();
      state.adminAuthenticated = false;
      state.adminUserEmail = '';
      state.adminPasswordInput = '';
      state.orders = [];
      state.productInteractions = [];
      state.adminAlertsInitialized = false;
      state.adminSeenOrderIds.clear();
      state.adminSeenReviewIds.clear();
      state.adminProductModal = null;
      state.adminOrderModal = null;
      state.adminReviewModal = null;
      state.adminPromoModal = null;
      state.adminConfirmModal = null;
      renderHeader();
      renderAdminModal();
      showToast('অ্যাডমিন সেশন থেকে সফলভাবে লগআউট হয়েছেন।');
    });

    document.getElementById('admin-email-input')?.addEventListener('input', (e) => {
      state.adminEmailInput = e.target.value;
    });
    document.getElementById('admin-password-input')?.addEventListener('input', (e) => {
      state.adminPasswordInput = e.target.value;
    });
    document.getElementById('admin-login-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.adminAuthLoading) return;
      const email = state.adminEmailInput.trim();
      const password = state.adminPasswordInput;
      if (!email || !password) {
        state.adminAuthError = 'অনুগ্রহ করে অ্যাডমিন ইমেইল এবং পাসওয়ার্ড দিন।';
        renderAdminModal();
        return;
      }
      state.adminAuthLoading = true;
      state.adminAuthError = '';
      renderAdminModal();

      try {
        const session = await AuraSupabase.signInAdmin(email, password);
        state.adminAuthenticated = true;
        state.adminUserEmail = session.user?.email || email;
        state.adminPasswordInput = '';
        state.adminAuthError = '';
        state.adminOrdersLoading = true;
        renderHeader();
        renderAdminModal();

        await refreshAdminProtectedData();
        startAdminLiveSync();
        showToast('অ্যাডমিন প্যানেলে সফলভাবে লগইন হয়েছে!');
      } catch {
        state.adminAuthenticated = false;
        state.adminAuthError = 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়। অনুগ্রহ করে আপনার Supabase Admin অ্যাকাউন্ট ব্যবহার করুন।';
      } finally {
        state.adminAuthLoading = false;
        state.adminOrdersLoading = false;
        renderAdminModal();
      }
    });

    root.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-admin-tab');
        state.adminActiveTab = nextTab;
        if (nextTab === 'settings') {
          state.adminSettingsDraft = { ...state.siteSettings };
          state.adminSeoFeedback = '';
        }
        renderAdminModal();
      });
    });

    // ----- Orders Tab Listeners (Delegated for Live Search Stability) -----
    const bindOrderRowListeners = () => {
      const tbody = document.getElementById('admin-orders-tbody');
      if (!tbody) return;

      tbody.querySelectorAll('[data-copy-phone]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const phoneVal = btn.getAttribute('data-copy-phone') || '';
          try {
            await navigator.clipboard.writeText(phoneVal);
            showToast(`মোবাইল নম্বর কপি করা হয়েছে: ${phoneVal}`);
          } catch {
            showToast(`নম্বর: ${phoneVal}`);
          }
        });
      });

      tbody.querySelectorAll('[data-admin-ord-status]').forEach((sel) => {
        sel.addEventListener('change', async (e) => {
          const id = sel.getAttribute('data-admin-ord-status');
          const ord = state.orders.find((o) => o.id === id);
          const nextStatus = e.target.value;
          if (!ord) return;
          const prevStatus = ord.status;
          try {
            let nextDeducted = Boolean(ord.stockDeducted);
            if (nextStatus === 'Verified' && !ord.stockDeducted && ord.watchId) {
              const stockRes = await AuraSupabase.decrementProductStock(ord.watchId, ord.quantity);
              if (stockRes) {
                nextDeducted = true;
                const w = state.watches.find((x) => x.id === stockRes.id);
                if (w) {
                  w.stockCount = stockRes.stockCount;
                  w.stockStatus = stockRes.stockStatus;
                }
                renderCatalog();
                renderDirectOrderForm();
                if (state.quickViewWatchId) renderQuickViewModal();
              }
            }
            await AuraSupabase.updateOrderStatus(id, nextStatus, nextDeducted);
            ord.status = nextStatus;
            ord.stockDeducted = nextDeducted;
            if (state.trackerFoundOrder && state.trackerFoundOrder.orderNumber === ord.orderNumber) {
              state.trackerFoundOrder.status = nextStatus;
              renderParcelTracker();
            }
            renderHeader();
            renderAdminModal();
            showToast(`অর্ডার #${ord.orderNumber} স্ট্যাটাস "${getStatusBn(ord.status)}" করা হয়েছে`);
          } catch {
            ord.status = prevStatus;
            renderAdminModal();
            showToast('অর্ডার স্ট্যাটাস আপডেট করা যায়নি।');
          }
        });
      });

      tbody.querySelectorAll('[data-admin-ord-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-ord-edit');
          const ord = state.orders.find((o) => o.id === id);
          if (ord) {
            state.adminOrderModal = { draft: { ...ord } };
            renderAdminModal();
          }
        });
      });

      tbody.querySelectorAll('[data-admin-ord-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-ord-del');
          const ord = state.orders.find((o) => o.id === id);
          if (ord) {
            state.adminConfirmModal = {
              type: 'order',
              id: ord.id,
              title: `অর্ডার #${ord.orderNumber} ডিলিট`,
              message: 'আপনি কি নিশ্চিতভাবে এই অর্ডারটি ডিলিট করতে চান?',
            };
            renderAdminModal();
          }
        });
      });
    };

    document.getElementById('admin-order-search')?.addEventListener('input', (e) => {
      state.adminOrderSearch = e.target.value;
      const tbody = document.getElementById('admin-orders-tbody');
      if (tbody) {
        tbody.innerHTML = renderOrdersRowsHtml();
        bindOrderRowListeners();
        refreshIcons();
      }
    });
    document.getElementById('admin-order-status-filter')?.addEventListener('change', (e) => {
      state.adminOrderStatusFilter = e.target.value;
      const tbody = document.getElementById('admin-orders-tbody');
      if (tbody) {
        tbody.innerHTML = renderOrdersRowsHtml();
        bindOrderRowListeners();
        refreshIcons();
      }
    });
    bindOrderRowListeners();

    // ----- Products Tab Listeners -----
    const bindProductRowListeners = () => {
      const tbody = document.getElementById('admin-products-tbody');
      if (!tbody) return;

      tbody.querySelectorAll('[data-admin-prod-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-prod-edit');
          const w = state.watches.find((x) => x.id === id);
          if (w) {
            state.adminProductModal = {
              mode: 'edit',
              draft: {
                ...w,
                highlights: Array.isArray(w.highlights) ? [...w.highlights] : [],
              },
            };
            renderAdminModal();
          }
        });
      });

      tbody.querySelectorAll('[data-admin-prod-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-prod-del');
          const w = state.watches.find((x) => x.id === id);
          if (w) {
            state.adminConfirmModal = {
              type: 'product',
              id: w.id,
              title: `"${w.title}" ডিলিট`,
              message: `আপনি কি নিশ্চিতভাবে "${w.title}" ঘড়িটি স্টোর ও ডাটাবেস থেকে স্থায়ীভাবে ডিলিট করতে চান?`,
            };
            renderAdminModal();
          }
        });
      });
    };

    document.getElementById('admin-product-search')?.addEventListener('input', (e) => {
      state.adminProductSearch = e.target.value;
      const tbody = document.getElementById('admin-products-tbody');
      if (tbody) {
        tbody.innerHTML = renderProductsRowsHtml();
        bindProductRowListeners();
        refreshIcons();
      }
    });
    document.getElementById('admin-product-status-filter')?.addEventListener('change', (e) => {
      state.adminProductStatusFilter = e.target.value;
      const tbody = document.getElementById('admin-products-tbody');
      if (tbody) {
        tbody.innerHTML = renderProductsRowsHtml();
        bindProductRowListeners();
        refreshIcons();
      }
    });
    document.getElementById('admin-open-add-product-btn')?.addEventListener('click', () => {
      state.adminProductModal = {
        mode: 'add',
        draft: {
          id: `ats-watch-${Date.now()}`,
          title: '',
          category: 'chronograph',
          price: 18500,
          originalPrice: 22000,
          image: '/src/assets/images/watch_sapphire_chrono_1794224903453.jpg',
          caseDiameter: '৪২মিমি',
          strapMaterial: '৩১৬এল সলিড স্টেইনলেস স্টিল',
          glass: 'স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল',
          movement: 'হাই-প্রিসিশন জাপানিজ মেকা-কোয়ার্টজ মুভমেন্ট',
          waterResistance: '১০ ATM (১০০ মিটার)',
          warranty: '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
          stockStatus: 'In Stock',
          stockCount: 10,
          featured: false,
          highlights: [
            'হাই-প্রিসিশন জাপানিজ মুভমেন্ট',
            '৩১৬এল সলিড স্টেইনলেস স্টিল কেস',
            'স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল গ্লাস',
            '১০০ মিটার ওয়াটার রেজিস্ট্যান্স',
          ],
          description: '',
          descriptionBn:
            'হাই-প্রিসিশন জাপানিজ মুভমেন্ট, ৩১৬এল সলিড স্টেইনলেস স্টিল কেস ও স্ক্র্যাচ-প্রুফ সাফায়ার ক্রিস্টাল গ্লাসে তৈরি লাক্সারি টাইমপিস।',
        },
      };
      renderAdminModal();
    });
    bindProductRowListeners();

    // ----- Reviews Tab Listeners -----
    const bindReviewCardListeners = () => {
      const container = document.getElementById('admin-reviews-container');
      if (!container) return;

      container.querySelectorAll('[data-admin-rev-verify]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (state.adminSavingAction) return;
          const id = btn.getAttribute('data-admin-rev-verify');
          const rev = state.reviews.find((r) => r.id === id);
          if (!rev) return;
          const nextVerified = !rev.verified;
          state.adminSavingAction = true;
          try {
            const updated = await AuraSupabase.updateReview(id, { verified: nextVerified });
            const idx = state.reviews.findIndex((r) => r.id === id);
            if (idx >= 0) state.reviews[idx] = updated;
            renderReviews();
            renderAdminModal();
            showToast(
              nextVerified
                ? `"${rev.name}" এর রিভিউটি ভেরিফাইড হিসেবে চিহ্নিত হয়েছে।`
                : `"${rev.name}" এর ভেরিফাইড ব্যাজ সরানো হয়েছে।`
            );
          } catch {
            showToast('রিভিউ ভেরিফিকেশন আপডেট করা যায়নি।');
          } finally {
            state.adminSavingAction = false;
          }
        });
      });

      container.querySelectorAll('[data-admin-rev-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-rev-edit');
          const rev = state.reviews.find((r) => r.id === id);
          if (rev) {
            state.adminReviewModal = { mode: 'edit', draft: { ...rev } };
            renderAdminModal();
          }
        });
      });

      container.querySelectorAll('[data-admin-rev-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-rev-del');
          const rev = state.reviews.find((r) => r.id === id);
          if (rev) {
            state.adminConfirmModal = {
              type: 'review',
              id: rev.id,
              title: `"${rev.name}" এর রিভিউ ডিলিট`,
              message: 'আপনি কি নিশ্চিতভাবে এই রিভিউটি ডাটাবেস থেকে স্থায়ীভাবে ডিলিট করতে চান?',
            };
            renderAdminModal();
          }
        });
      });
    };

    document.getElementById('admin-review-search')?.addEventListener('input', (e) => {
      state.adminReviewSearch = e.target.value;
      const container = document.getElementById('admin-reviews-container');
      if (container) {
        container.innerHTML = renderReviewsCardsHtml();
        bindReviewCardListeners();
        refreshIcons();
      }
    });
    document.getElementById('admin-review-filter')?.addEventListener('change', (e) => {
      state.adminReviewFilter = e.target.value;
      const container = document.getElementById('admin-reviews-container');
      if (container) {
        container.innerHTML = renderReviewsCardsHtml();
        bindReviewCardListeners();
        refreshIcons();
      }
    });
    document.getElementById('admin-open-add-review-btn')?.addEventListener('click', () => {
      state.adminReviewModal = {
        mode: 'add',
        draft: {
          id: `rev-${Date.now()}`,
          name: '',
          city: 'গুলশান-২, ঢাকা',
          watchModel: state.watches[0]?.title || 'Aura Sapphire Chronograph',
          rating: 5,
          date: 'এইমাত্র',
          comment: '',
          verified: true,
        },
      };
      renderAdminModal();
    });
    bindReviewCardListeners();

    // ----- Promo Codes Tab Listeners -----
    const bindPromoRowListeners = () => {
      const tbody = document.getElementById('admin-promos-tbody');
      if (!tbody) return;

      tbody.querySelectorAll('[data-admin-promo-toggle]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (state.adminSavingAction) return;
          const id = btn.getAttribute('data-admin-promo-toggle');
          const promo = state.promoCodes.find((p) => p.id === id);
          if (!promo) return;
          state.adminSavingAction = true;
          try {
            const updated = await AuraSupabase.togglePromoCode(id, !promo.active);
            const idx = state.promoCodes.findIndex((p) => p.id === id);
            if (idx >= 0) state.promoCodes[idx] = updated;
            showToast(`প্রমো কোড '${updated.code}' ${updated.active ? 'সক্রিয়' : 'নিষ্ক্রিয়'} করা হয়েছে।`);
          } catch {
            showToast('প্রমো কোড স্ট্যাটাস পরিবর্তন করা যায়নি।');
          } finally {
            state.adminSavingAction = false;
            renderAdminModal();
          }
        });
      });

      tbody.querySelectorAll('[data-admin-promo-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-promo-edit');
          const promo = state.promoCodes.find((p) => p.id === id);
          if (promo) {
            state.adminPromoModal = { mode: 'edit', draft: { ...promo } };
            renderAdminModal();
          }
        });
      });

      tbody.querySelectorAll('[data-admin-promo-del]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-admin-promo-del');
          const promo = state.promoCodes.find((p) => p.id === id);
          if (promo) {
            state.adminConfirmModal = {
              type: 'promo',
              id: promo.id,
              title: `প্রমো কোড '${promo.code}' ডিলিট`,
              message: 'আপনি কি নিশ্চিতভাবে এই প্রমো কোডটি ডিলিট করতে চান?',
            };
            renderAdminModal();
          }
        });
      });
    };

    document.getElementById('admin-promo-search')?.addEventListener('input', (e) => {
      state.adminPromoSearch = e.target.value;
      const tbody = document.getElementById('admin-promos-tbody');
      if (tbody) {
        tbody.innerHTML = renderPromosRowsHtml();
        bindPromoRowListeners();
        refreshIcons();
      }
    });
    document.getElementById('admin-open-add-promo-btn')?.addEventListener('click', () => {
      state.adminPromoModal = {
        mode: 'add',
        draft: {
          id: `promo-${Date.now()}`,
          code: '',
          discountType: 'percent',
          discountValue: 15,
          minOrderAmount: 0,
          usageLimit: null,
          usedCount: 0,
          active: true,
        },
      };
      renderAdminModal();
    });
    bindPromoRowListeners();

    // ----- Analytics Tab Clear Button -----
    document.getElementById('admin-clear-analytics-btn')?.addEventListener('click', () => {
      state.adminConfirmModal = {
        type: 'analytics',
        id: 'all',
        title: 'টাচ ও ভিজিট অ্যানালিটিক্স রিসেট',
        message: 'আপনি কি নিশ্চিতভাবে সকল ঘড়ির টাচ ও রিপিট-ভিজিট লগ স্থায়ীভাবে মুছে ফেলতে চান?',
      };
      renderAdminModal();
    });

    // ----- Sub-Modal Handlers (Confirm, Order Edit, Product Add/Edit, Review Add/Edit, Promo Add/Edit) -----
    document.getElementById('admin-submodal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'admin-submodal-backdrop') {
        state.adminConfirmModal = null;
        state.adminOrderModal = null;
        state.adminProductModal = null;
        state.adminReviewModal = null;
        state.adminPromoModal = null;
        renderAdminModal();
      }
    });

    document.getElementById('admin-confirm-cancel')?.addEventListener('click', () => {
      state.adminConfirmModal = null;
      renderAdminModal();
    });
    document.getElementById('admin-confirm-proceed')?.addEventListener('click', async () => {
      const cm = state.adminConfirmModal;
      if (!cm || state.adminSavingAction) return;
      state.adminSavingAction = true;
      renderAdminModal();
      try {
        if (cm.type === 'order') {
          await AuraSupabase.deleteOrder(cm.id);
          state.orders = state.orders.filter((o) => o.id !== cm.id);
          state.sessionOrders = state.sessionOrders.filter((o) => o.id !== cm.id);
          renderHeader();
          showToast('অর্ডারটি স্থায়ীভাবে ডিলিট করা হয়েছে।');
        } else if (cm.type === 'product') {
          await AuraSupabase.deleteProduct(cm.id);
          state.watches = state.watches.filter((w) => w.id !== cm.id);
          state.cartItems = state.cartItems.filter((ci) => ci.watch.id !== cm.id);
          state.wishlistIds.delete(cm.id);
          if (state.orderWatchId === cm.id) {
            state.orderWatchId = state.watches[0]?.id || '';
          }
          if (state.quickViewWatchId === cm.id) {
            state.quickViewWatchId = null;
            renderQuickViewModal();
          }
          saveState();
          updateHeaderCounts();
          renderHero();
          renderCatalog();
          renderDirectOrderForm();
          showToast('ঘড়িটি স্টোর ও ডাটাবেস থেকে ডিলিট করা হয়েছে।');
        } else if (cm.type === 'review') {
          await AuraSupabase.deleteReview(cm.id);
          state.reviews = state.reviews.filter((r) => r.id !== cm.id);
          renderHeader();
          renderReviews();
          showToast('রিভিউটি স্থায়ীভাবে ডিলিট করা হয়েছে।');
        } else if (cm.type === 'promo') {
          await AuraSupabase.deletePromoCode(cm.id);
          state.promoCodes = state.promoCodes.filter((p) => p.id !== cm.id);
          showToast('প্রমো কোডটি ডিলিট করা হয়েছে।');
        } else if (cm.type === 'analytics') {
          await AuraSupabase.clearProductInteractions();
          state.productInteractions = [];
          try {
            localStorage.removeItem('ats_touched_watches');
          } catch {
            // Ignore storage errors
          }
          showToast('সকল টাচ ও ভিজিট অ্যানালিটিক্স লগ রিসেট করা হয়েছে।');
        }
        state.adminConfirmModal = null;
      } catch {
        showToast('ডিলিট করা যায়নি। অনুগ্রহ করে অ্যাডমিন সেশন ও ডাটাবেস পারমিশন চেক করুন।');
      } finally {
        state.adminSavingAction = false;
        renderAdminModal();
      }
    });

    const closePromoModal = () => {
      state.adminPromoModal = null;
      renderAdminModal();
    };
    document.getElementById('admin-promo-modal-close')?.addEventListener('click', closePromoModal);
    document.getElementById('admin-promo-modal-cancel')?.addEventListener('click', closePromoModal);
    document.getElementById('admin-promo-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.adminPromoModal || state.adminSavingAction) return;
      const pm = state.adminPromoModal;
      const cleanCode = (document.getElementById('adm-promo-code')?.value || '').trim().toUpperCase();
      if (!cleanCode) return;
      const limitRaw = (document.getElementById('adm-promo-limit')?.value || '').trim();
      const payload = {
        id: pm.mode === 'edit' ? pm.draft.id : `promo-${cleanCode.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now()}`,
        code: cleanCode,
        discountType: document.getElementById('adm-promo-type')?.value === 'fixed' ? 'fixed' : 'percent',
        discountValue: Math.max(1, Number(document.getElementById('adm-promo-value')?.value || 10)),
        minOrderAmount: Math.max(0, Number(document.getElementById('adm-promo-min')?.value || 0)),
        usageLimit: limitRaw ? Math.max(1, Math.round(Number(limitRaw))) : null,
        usedCount: pm.mode === 'edit' ? Number(pm.draft.usedCount) || 0 : 0,
        active: Boolean(document.getElementById('adm-promo-active')?.checked),
      };

      state.adminSavingAction = true;
      renderAdminModal();
      try {
        const saved = await AuraSupabase.upsertPromoCode(payload);
        const idx = state.promoCodes.findIndex((p) => p.id === saved.id);
        if (idx >= 0) {
          state.promoCodes[idx] = saved;
        } else {
          state.promoCodes.unshift(saved);
        }
        state.adminPromoModal = null;
        showToast(`প্রমো কোড '${saved.code}' সফলভাবে সংরক্ষিত হয়েছে।`);
      } catch (err) {
        showToast(
          String(err?.code || '') === '23505'
            ? 'এই প্রমো কোডটি ইতোমধ্যে রয়েছে। অন্য একটি নাম দিন।'
            : 'প্রমো কোড সংরক্ষণ করা যায়নি।'
        );
      } finally {
        state.adminSavingAction = false;
        renderAdminModal();
      }
    });

    const closeOrderModal = () => {
      state.adminOrderModal = null;
      renderAdminModal();
    };
    document.getElementById('admin-order-modal-close')?.addEventListener('click', closeOrderModal);
    document.getElementById('admin-order-modal-cancel')?.addEventListener('click', closeOrderModal);
    document.getElementById('admin-order-edit-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.adminOrderModal || state.adminSavingAction) return;
      const ordId = state.adminOrderModal.draft.id;
      const existingOrd = state.orders.find((o) => o.id === ordId);
      const nextStatus = document.getElementById('adm-ord-status')?.value || 'Order Placed';
      const patch = {
        customerName: document.getElementById('adm-ord-name')?.value?.trim() || '',
        phone: document.getElementById('adm-ord-phone')?.value?.trim() || '',
        address: document.getElementById('adm-ord-address')?.value?.trim() || '',
        courierName: document.getElementById('adm-ord-courier')?.value?.trim() || '',
        grandTotal: Math.max(0, Number(document.getElementById('adm-ord-total')?.value || 0)),
        status: nextStatus,
        notes: document.getElementById('adm-ord-notes')?.value?.trim() || '',
      };
      if (!patch.customerName || !patch.phone || !patch.address) return;

      state.adminSavingAction = true;
      renderAdminModal();
      try {
        if (nextStatus === 'Verified' && existingOrd && !existingOrd.stockDeducted && existingOrd.watchId) {
          const stockRes = await AuraSupabase.decrementProductStock(
            existingOrd.watchId,
            existingOrd.quantity
          );
          if (stockRes) {
            patch.stockDeducted = true;
            const w = state.watches.find((x) => x.id === stockRes.id);
            if (w) {
              w.stockCount = stockRes.stockCount;
              w.stockStatus = stockRes.stockStatus;
            }
            renderCatalog();
            renderDirectOrderForm();
            if (state.quickViewWatchId) renderQuickViewModal();
          }
        }
        const updated = await AuraSupabase.updateOrder(ordId, patch);
        const idx = state.orders.findIndex((o) => o.id === ordId);
        if (idx >= 0) state.orders[idx] = updated;
        if (state.trackerFoundOrder && state.trackerFoundOrder.orderNumber === updated.orderNumber) {
          state.trackerFoundOrder.status = updated.status;
          state.trackerFoundOrder.courierName = updated.courierName;
          renderParcelTracker();
        }
        state.adminOrderModal = null;
        renderHeader();
        showToast(`অর্ডার #${updated.orderNumber} সফলভাবে আপডেট করা হয়েছে।`);
      } catch {
        showToast('অর্ডার আপডেট সংরক্ষণ করা যায়নি।');
      } finally {
        state.adminSavingAction = false;
        renderAdminModal();
      }
    });

    const closeProdModal = () => {
      state.adminProductModal = null;
      renderAdminModal();
    };
    document.getElementById('admin-prod-modal-close')?.addEventListener('click', closeProdModal);
    document.getElementById('admin-prod-modal-cancel')?.addEventListener('click', closeProdModal);

    const updateModalDiscBadge = () => {
      const orig = Number(document.getElementById('adm-prod-original-price')?.value || 0);
      const sale = Number(document.getElementById('adm-prod-price')?.value || 0);
      const badge = document.getElementById('adm-modal-discount-badge');
      if (!badge) return;
      const pct = calculateDiscountPercent(orig, sale);
      badge.textContent = pct > 0 ? `🔥 ${toBanglaDigits(pct)}% ছাড়` : 'রেগুলার মূল্য';
    };
    document.getElementById('adm-prod-original-price')?.addEventListener('input', updateModalDiscBadge);
    document.getElementById('adm-prod-price')?.addEventListener('input', updateModalDiscBadge);

    document.getElementById('adm-prod-img')?.addEventListener('input', (e) => {
      const prev = document.getElementById('adm-prod-img-preview');
      if (prev && e.target.value.trim()) prev.src = e.target.value.trim();
    });
    document.getElementById('adm-prod-img-file')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        const urlInput = document.getElementById('adm-prod-img');
        const prev = document.getElementById('adm-prod-img-preview');
        if (urlInput) urlInput.value = dataUrl;
        if (prev) prev.src = dataUrl;
        if (state.adminProductModal?.draft) {
          state.adminProductModal.draft.image = dataUrl;
        }
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('admin-product-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.adminProductModal || state.adminSavingAction) return;
      const pm = state.adminProductModal;
      const titleVal = document.getElementById('adm-prod-title')?.value?.trim();
      if (!titleVal) return;

      const priceVal = Math.max(0, Number(document.getElementById('adm-prod-price')?.value || 0));
      const origVal = Math.max(0, Number(document.getElementById('adm-prod-original-price')?.value || priceVal));
      const highlightsRaw = document.getElementById('adm-prod-highlights')?.value || '';
      const highlightsArr = highlightsRaw
        .split(/\r?\n|,/)
        .map((s) => s.trim())
        .filter(Boolean);
      const descVal = document.getElementById('adm-prod-desc')?.value?.trim() || '';

      const productData = {
        id: pm.mode === 'edit' ? pm.draft.id : `ats-watch-${Date.now()}`,
        title: titleVal,
        category: document.getElementById('adm-prod-category')?.value || 'chronograph',
        price: priceVal,
        originalPrice: origVal,
        image:
          document.getElementById('adm-prod-img')?.value?.trim() ||
          '/src/assets/images/watch_sapphire_chrono_1794224903453.jpg',
        caseDiameter: document.getElementById('adm-prod-case')?.value?.trim() || '৪২মিমি',
        strapMaterial: document.getElementById('adm-prod-strap')?.value?.trim() || '৩১৬এল স্টিল',
        glass: document.getElementById('adm-prod-glass')?.value?.trim() || 'স্যাফায়ার ক্রিস্টাল',
        movement: document.getElementById('adm-prod-movement')?.value?.trim() || 'অটোমেটিক / কোয়ার্টজ',
        waterResistance: document.getElementById('adm-prod-water')?.value?.trim() || '১০ ATM',
        warranty:
          document.getElementById('adm-prod-warranty')?.value?.trim() ||
          '২ বছরের আন্তর্জাতিক ওয়ারেন্টি',
        stockStatus: document.getElementById('adm-prod-status')?.value || 'In Stock',
        stockCount: Math.max(0, Number(document.getElementById('adm-prod-stock')?.value || 0)),
        featured: Boolean(document.getElementById('adm-prod-featured')?.checked),
        highlights: highlightsArr,
        description: descVal,
        descriptionBn: descVal,
        rating: pm.draft.rating || 5.0,
        reviewCount: pm.draft.reviewCount || 1,
      };

      state.adminSavingAction = true;
      renderAdminModal();
      try {
        if (pm.mode === 'edit') {
          const updated = await AuraSupabase.updateProduct(productData.id, productData);
          const idx = state.watches.findIndex((x) => x.id === updated.id);
          if (idx >= 0) state.watches[idx] = updated;
          state.cartItems.forEach((ci) => {
            if (ci.watch.id === updated.id) ci.watch = { ...updated };
          });
          saveState();
          showToast(`"${updated.title}" সফলভাবে আপডেট করা হয়েছে।`);
        } else {
          const inserted = await AuraSupabase.insertProduct(productData);
          state.watches.unshift(inserted);
          showToast(`নতুন ঘড়ি "${inserted.title}" লাইভ স্টোরে যোগ হয়েছে।`);
        }
        state.adminProductModal = null;
        renderHero();
        renderCatalog();
        renderDirectOrderForm();
        if (state.quickViewWatchId) renderQuickViewModal();
        if (state.isCartOpen) renderCartDrawer();
      } catch {
        showToast('ঘড়ির তথ্য Supabase-এ সংরক্ষণ করা যায়নি।');
      } finally {
        state.adminSavingAction = false;
        renderAdminModal();
      }
    });

    const closeReviewModal = () => {
      state.adminReviewModal = null;
      renderAdminModal();
    };
    document.getElementById('admin-rev-modal-close')?.addEventListener('click', closeReviewModal);
    document.getElementById('admin-rev-modal-cancel')?.addEventListener('click', closeReviewModal);
    document.getElementById('admin-review-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.adminReviewModal || state.adminSavingAction) return;
      const rm = state.adminReviewModal;
      const payload = {
        name: document.getElementById('adm-rev-name')?.value?.trim() || '',
        city: document.getElementById('adm-rev-city')?.value?.trim() || 'ঢাকা, বাংলাদেশ',
        watchModel: document.getElementById('adm-rev-model')?.value?.trim() || '',
        rating: Math.min(5, Math.max(1, Number(document.getElementById('adm-rev-rating')?.value || 5))),
        date: document.getElementById('adm-rev-date')?.value?.trim() || 'এইমাত্র',
        comment: document.getElementById('adm-rev-comment')?.value?.trim() || '',
        verified: Boolean(document.getElementById('adm-rev-verified')?.checked),
      };
      if (!payload.name || !payload.watchModel || !payload.comment) return;

      state.adminSavingAction = true;
      renderAdminModal();
      try {
        if (rm.mode === 'edit') {
          const updated = await AuraSupabase.updateReview(rm.draft.id, payload);
          const idx = state.reviews.findIndex((r) => r.id === updated.id);
          if (idx >= 0) state.reviews[idx] = updated;
          showToast(`"${updated.name}" এর রিভিউ আপডেট হয়েছে।`);
        } else {
          const saved = await AuraSupabase.insertReview({
            id: `rev-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
            ...payload,
          });
          state.reviews.unshift(saved);
          showToast('নতুন রিভিউটি সফলভাবে প্রকাশিত হয়েছে।');
        }
        state.adminReviewModal = null;
        renderReviews();
      } catch {
        showToast('রিভিউ সংরক্ষণ করা যায়নি।');
      } finally {
        state.adminSavingAction = false;
        renderAdminModal();
      }
    });

    // ----- Website & Store Settings Tab Handlers -----
    const syncSeoPreview = () => {
      const d = state.adminSettingsDraft || state.siteSettings;
      const health = evaluateSeoHealth(d);
      const kwList = parseKeywordsList(d.keywords);

      const titlePrev = document.getElementById('seo-preview-title');
      if (titlePrev) titlePrev.textContent = (d.title || '').trim() || DEFAULT_SEO_SETTINGS.title;

      const descPrev = document.getElementById('seo-preview-description');
      if (descPrev) descPrev.textContent = (d.description || '').trim() || DEFAULT_SEO_SETTINGS.description;

      const kwPrev = document.getElementById('seo-preview-keywords');
      if (kwPrev) {
        kwPrev.innerHTML = kwList
          .map((kw) => `<span class="px-2 py-0.5 rounded-lg bg-[var(--theme-surface)] border border-[var(--theme-border-subtle)] text-[var(--theme-accent)] text-[10px] font-medium">${escapeHtml(kw)}</span>`)
          .join('');
      }

      const tc = document.getElementById('seo-title-counter');
      if (tc) tc.textContent = `${health.titleLength} অক্ষর`;
      const dc = document.getElementById('seo-desc-counter');
      if (dc) dc.textContent = `${health.descriptionLength} অক্ষর`;
      const kc = document.getElementById('seo-keywords-counter');
      if (kc) kc.textContent = `${health.keywordCount} টি কিওয়ার্ড`;
    };

    const ensureDraft = () => {
      if (!state.adminSettingsDraft) state.adminSettingsDraft = { ...state.siteSettings };
      return state.adminSettingsDraft;
    };

    document.getElementById('adm-set-store-title')?.addEventListener('input', (e) => {
      ensureDraft().storeTitle = e.target.value;
    });
    document.getElementById('adm-set-announcement')?.addEventListener('input', (e) => {
      ensureDraft().announcementText = e.target.value;
    });
    document.getElementById('adm-set-hero-headline')?.addEventListener('input', (e) => {
      ensureDraft().heroHeadline = e.target.value;
    });
    document.getElementById('adm-set-hero-subheadline')?.addEventListener('input', (e) => {
      ensureDraft().heroSubheadline = e.target.value;
    });
    document.getElementById('adm-set-hotline')?.addEventListener('input', (e) => {
      ensureDraft().hotlinePhone = e.target.value;
    });
    document.getElementById('adm-set-whatsapp')?.addEventListener('input', (e) => {
      ensureDraft().whatsappNumber = e.target.value;
    });
    document.getElementById('adm-set-email')?.addEventListener('input', (e) => {
      ensureDraft().contactEmail = e.target.value;
    });
    document.getElementById('adm-set-inside-fee')?.addEventListener('input', (e) => {
      ensureDraft().insideCityFee = Number(e.target.value);
    });
    document.getElementById('adm-set-outside-fee')?.addEventListener('input', (e) => {
      ensureDraft().outsideCityFee = Number(e.target.value);
    });
    document.getElementById('adm-set-promo-code')?.addEventListener('input', (e) => {
      ensureDraft().activePromoCode = e.target.value.toUpperCase();
    });
    document.getElementById('adm-set-promo-pct')?.addEventListener('input', (e) => {
      ensureDraft().promoDiscountPercent = Number(e.target.value);
    });
    document.getElementById('admin-seo-title')?.addEventListener('input', (e) => {
      ensureDraft().title = e.target.value;
      syncSeoPreview();
    });
    document.getElementById('admin-seo-description')?.addEventListener('input', (e) => {
      ensureDraft().description = e.target.value;
      syncSeoPreview();
    });
    document.getElementById('admin-seo-keywords')?.addEventListener('input', (e) => {
      ensureDraft().keywords = e.target.value;
      syncSeoPreview();
    });

    const applySavedSiteSettings = (savedObj, feedbackMsg) => {
      const merged = normalizeSiteSettings(savedObj, DEFAULT_SITE_SETTINGS);
      state.siteSettings = merged;
      state.adminSettingsDraft = { ...merged };
      state.seoSettings = {
        title: merged.title,
        description: merged.description,
        keywords: merged.keywords,
      };
      state.adminSeoDraftTitle = merged.title;
      state.adminSeoDraftDescription = merged.description;
      state.adminSeoDraftKeywords = merged.keywords;
      state.adminSeoFeedback = feedbackMsg;
      if (state.cartAppliedCoupon) {
        state.cartAppliedCoupon = merged.activePromoCode;
        state.cartCouponInput = merged.activePromoCode;
      }
      applyThemeToDocument(merged.activeTheme);
      applySeoMetaToDocument(state.seoSettings);
      renderHeader();
      renderHero();
      renderCatalog();
      renderDirectOrderForm();
      renderParcelTracker();
      renderReviews();
      renderFaqSection();
      renderFooter();
      renderChatbot();
      if (state.isCartOpen) renderCartDrawer();
      renderAdminModal();
    };

    root.querySelectorAll('[data-admin-theme-pick]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (state.adminSavingAction) return;
        const pickedId = normalizeThemeId(btn.getAttribute('data-admin-theme-pick'));
        const themeObj = getThemeDefinition(pickedId);
        const prevTheme = state.siteSettings.activeTheme || '#1';

        // Apply immediately across entire website
        state.siteSettings.activeTheme = pickedId;
        ensureDraft().activeTheme = pickedId;
        applyThemeToDocument(pickedId);
        state.adminSeoFeedback = `থিম ${themeObj.id} (${themeObj.name}) লাইভ প্রয়োগ হয়েছে — Supabase-এ সংরক্ষণ হচ্ছে...`;
        renderHeader();
        renderHero();
        renderCatalog();
        renderDirectOrderForm();
        renderParcelTracker();
        renderReviews();
        renderFaqSection();
        renderFooter();
        renderChatbot();
        renderAdminModal();

        state.adminSavingAction = true;
        try {
          const fullNormalized = normalizeSiteSettings(
            { ...state.siteSettings, ...ensureDraft(), activeTheme: pickedId },
            DEFAULT_SITE_SETTINGS
          );
          const persistedTheme = await AuraSupabase.saveActiveTheme(pickedId, fullNormalized);
          state.siteSettings.activeTheme = normalizeThemeId(persistedTheme);
          ensureDraft().activeTheme = state.siteSettings.activeTheme;
          state.adminSeoFeedback = `থিম ${themeObj.id} (${themeObj.name}) সফলভাবে Supabase-এ সংরক্ষিত ও পুরো ওয়েবসাইটে প্রয়োগ হয়েছে!`;
          showToast(`থিম ${themeObj.id} (${themeObj.name}) সক্রিয় করা হয়েছে!`);
        } catch (err) {
          state.siteSettings.activeTheme = prevTheme;
          ensureDraft().activeTheme = prevTheme;
          applyThemeToDocument(prevTheme);
          const msg =
            err?.code === '42703' || String(err?.message || '').includes('column')
              ? 'active_theme কলামের জন্য অনুগ্রহ করে আপডেট করা supabase_schema.sql রান করুন।'
              : 'থিম Supabase-এ সংরক্ষণ করা যায়নি।';
          state.adminSeoFeedback = msg;
          showToast(msg);
        } finally {
          state.adminSavingAction = false;
          renderAdminModal();
        }
      });
    });

    document.getElementById('admin-seo-reset-btn')?.addEventListener('click', async () => {
      if (state.adminSavingAction) return;
      state.adminSavingAction = true;
      renderAdminModal();
      try {
        const saved = await AuraSupabase.saveSiteSettings({ ...DEFAULT_SITE_SETTINGS });
        applySavedSiteSettings(saved, 'ডিফল্ট ওয়েবসাইট সেটিংস, থিম (#1) ও SEO মেটা ট্যাগ পুনরুদ্ধার করা হয়েছে।');
        showToast('ডিফল্ট সেটিংস পুনরুদ্ধার করা হয়েছে');
      } catch (err) {
        const msg =
          err?.code === '42703' || String(err?.message || '').includes('column')
            ? 'নতুন সেটিংস কলামের জন্য অনুগ্রহ করে আপডেট করা supabase_schema.sql রান করুন।'
            : 'সেটিংস রিসেট সংরক্ষণ করা যায়নি।';
        showToast(msg);
      } finally {
        state.adminSavingAction = false;
        renderAdminModal();
      }
    });

    document.getElementById('admin-settings-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.adminSavingAction) return;
      const normalized = normalizeSiteSettings(ensureDraft(), DEFAULT_SITE_SETTINGS);
      state.adminSavingAction = true;
      renderAdminModal();
      try {
        const saved = await AuraSupabase.saveSiteSettings(normalized);
        applySavedSiteSettings(
          saved,
          'ওয়েবসাইটের সকল সেটিংস, থিম, ডেলিভারি ফি, প্রমো কোড ও SEO মেটা ট্যাগ Supabase-এ সংরক্ষণ এবং লাইভ প্রয়োগ করা হয়েছে!'
        );
        showToast('ওয়েবসাইট সেটিংস সফলভাবে আপডেট হয়েছে!');
      } catch (err) {
        const msg =
          err?.code === '42703' || String(err?.message || '').includes('column')
            ? 'নতুন সেটিংস সংরক্ষণের জন্য অনুগ্রহ করে Supabase SQL Editor-এ আপডেট করা supabase_schema.sql রান করুন।'
            : 'সেটিংস সংরক্ষণ করা যায়নি। অনুগ্রহ করে অ্যাডমিন সেশন চেক করুন।';
        showToast(msg);
      } finally {
        state.adminSavingAction = false;
        renderAdminModal();
      }
    });

    refreshIcons();
  }

  // ==========================================
  // 9. CLOUD SYNC, REALTIME ALERTS & INITIALIZATION
  // ==========================================
  let adminRealtimeUnsub = null;
  let adminPollTimer = null;

  function canSafelyRerenderAdminModal() {
    if (!state.isAdminOpen) return false;
    if (
      state.adminProductModal ||
      state.adminOrderModal ||
      state.adminReviewModal ||
      state.adminPromoModal ||
      state.adminConfirmModal
    ) {
      return false;
    }
    const activeEl = document.activeElement;
    const modalRoot = document.getElementById('admin-modal-root');
    if (
      activeEl &&
      modalRoot &&
      modalRoot.contains(activeEl) &&
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeEl.tagName)
    ) {
      return false;
    }
    return true;
  }

  function stopAdminLiveSync() {
    if (typeof adminRealtimeUnsub === 'function') {
      try {
        adminRealtimeUnsub();
      } catch {
        // Ignore cleanup errors
      }
      adminRealtimeUnsub = null;
    }
    if (adminPollTimer) {
      clearInterval(adminPollTimer);
      adminPollTimer = null;
    }
  }

  function startAdminLiveSync() {
    stopAdminLiveSync();
    if (!state.adminAuthenticated) return;

    adminRealtimeUnsub = AuraSupabase.subscribeAdminRealtime({
      onNewOrder: (ord) => {
        if (!ord || !ord.id) return;
        const alreadyHave = state.orders.some((o) => o.id === ord.id);
        if (!alreadyHave) {
          state.orders.unshift(ord);
        }
        const isUnseen = !state.adminSeenOrderIds.has(ord.id);
        state.adminSeenOrderIds.add(ord.id);
        if (isUnseen && String(ord.status || '').trim().toLowerCase() === 'order placed') {
          playAdminAlertChime();
          showToast(`🔔 নতুন অর্ডার #${ord.orderNumber} (${ord.customerName}) এসেছে!`);
        }
        renderHeader();
        if (canSafelyRerenderAdminModal()) renderAdminModal();
      },
      onOrderUpdate: (ord) => {
        if (!ord || !ord.id) return;
        const idx = state.orders.findIndex((o) => o.id === ord.id);
        if (idx >= 0) {
          state.orders[idx] = ord;
        }
        renderHeader();
        if (canSafelyRerenderAdminModal()) renderAdminModal();
      },
      onNewReview: (rev) => {
        if (!rev || !rev.id) return;
        const idx = state.reviews.findIndex((r) => r.id === rev.id);
        if (idx >= 0) {
          state.reviews[idx] = rev;
        } else {
          state.reviews.unshift(rev);
        }
        const isUnseen = !state.adminSeenReviewIds.has(rev.id);
        state.adminSeenReviewIds.add(rev.id);
        if (isUnseen && !rev.verified) {
          playAdminAlertChime();
          showToast(`💬 ক্রেতা "${rev.name}" এর নতুন রিভিউ জমা হয়েছে!`);
        }
        renderReviews();
        renderHeader();
        if (canSafelyRerenderAdminModal()) renderAdminModal();
      },
      onReviewUpdate: (rev) => {
        if (!rev || !rev.id) return;
        const idx = state.reviews.findIndex((r) => r.id === rev.id);
        if (idx >= 0) {
          state.reviews[idx] = rev;
        }
        renderReviews();
        renderHeader();
        if (canSafelyRerenderAdminModal()) renderAdminModal();
      },
      onProductsChange: async () => {
        try {
          const prods = await AuraSupabase.fetchProducts();
          if (Array.isArray(prods) && prods.length > 0) {
            state.watches = prods;
            renderCatalog();
            renderDirectOrderForm();
            if (canSafelyRerenderAdminModal()) renderAdminModal();
          }
        } catch {
          // Ignore background refresh error
        }
      },
      onSiteSettingsChange: async () => {
        try {
          const latest = await AuraSupabase.fetchSiteSettings();
          if (latest) {
            const merged = normalizeSiteSettings(latest, DEFAULT_SITE_SETTINGS);
            state.siteSettings = merged;
            applyThemeToDocument(merged.activeTheme);
            applySeoMetaToDocument(merged);
            renderHeader();
            renderHero();
            renderFooter();
          }
        } catch {
          // Ignore background refresh error
        }
      },
      onInteractionsChange: async () => {
        if (!state.adminAuthenticated) return;
        try {
          state.productInteractions = await AuraSupabase.fetchProductInteractions();
          if (state.adminActiveTab === 'analytics' && canSafelyRerenderAdminModal()) {
            renderAdminModal();
          }
        } catch {
          // Ignore background refresh error
        }
      },
    });

    // Periodic fallback polling while admin session is active
    adminPollTimer = setInterval(() => {
      if (state.adminAuthenticated) {
        refreshAdminProtectedData({ detectAlerts: true });
      }
    }, 15000);
  }

  async function refreshAdminProtectedData(options = {}) {
    const detectAlerts = Boolean(options?.detectAlerts);
    const [ordersRes, revsRes, promosRes, interRes] = await Promise.allSettled([
      AuraSupabase.fetchAdminOrders(),
      AuraSupabase.fetchReviews(),
      AuraSupabase.fetchPromoCodes(),
      AuraSupabase.fetchProductInteractions(),
    ]);

    let hasNewPendingOrder = false;
    let latestOrderNum = '';
    let hasNewUnverifiedReview = false;

    if (ordersRes.status === 'fulfilled' && Array.isArray(ordersRes.value)) {
      const nextOrders = ordersRes.value;
      if (state.adminAlertsInitialized && detectAlerts) {
        nextOrders.forEach((o) => {
          if (
            !state.adminSeenOrderIds.has(o.id) &&
            String(o.status || '').trim().toLowerCase() === 'order placed'
          ) {
            hasNewPendingOrder = true;
            if (!latestOrderNum) latestOrderNum = o.orderNumber;
          }
          state.adminSeenOrderIds.add(o.id);
        });
      } else {
        nextOrders.forEach((o) => state.adminSeenOrderIds.add(o.id));
      }
      state.orders = nextOrders;
    }

    if (revsRes.status === 'fulfilled' && Array.isArray(revsRes.value)) {
      const nextRevs = revsRes.value;
      if (state.adminAlertsInitialized && detectAlerts) {
        nextRevs.forEach((r) => {
          if (!state.adminSeenReviewIds.has(r.id) && !r.verified) {
            hasNewUnverifiedReview = true;
          }
          state.adminSeenReviewIds.add(r.id);
        });
      } else {
        nextRevs.forEach((r) => state.adminSeenReviewIds.add(r.id));
      }
      state.reviews = nextRevs;
      renderReviews();
    }

    if (promosRes.status === 'fulfilled' && Array.isArray(promosRes.value)) {
      state.promoCodes = promosRes.value;
    }

    if (interRes.status === 'fulfilled' && Array.isArray(interRes.value)) {
      state.productInteractions = interRes.value;
    }

    if (!state.adminAlertsInitialized) {
      state.adminAlertsInitialized = true;
    } else if (detectAlerts && (hasNewPendingOrder || hasNewUnverifiedReview)) {
      playAdminAlertChime();
      if (hasNewPendingOrder) {
        showToast(`🔔 নতুন অর্ডার #${latestOrderNum || 'নতুন'} এসেছে!`);
      } else if (hasNewUnverifiedReview) {
        showToast('💬 ক্রেতার নতুন রিভিউ জমা হয়েছে!');
      }
    }

    renderHeader();
    if (canSafelyRerenderAdminModal()) renderAdminModal();
  }

  async function loadCloudStoreData() {
    const [prodRes, revRes, seoRes, promoRes, sessionRes] = await Promise.allSettled([
      AuraSupabase.fetchProducts(),
      AuraSupabase.fetchReviews(),
      AuraSupabase.fetchSiteSettings(),
      AuraSupabase.fetchPromoCodes(),
      AuraSupabase.getSession(),
    ]);

    if (prodRes.status === 'fulfilled' && Array.isArray(prodRes.value) && prodRes.value.length > 0) {
      state.watches = prodRes.value;
      if (!state.watches.find((w) => w.id === state.orderWatchId) && state.watches[0]) {
        state.orderWatchId = state.watches[0].id;
      }
      // Keep cart items synchronized with latest cloud prices/details
      state.cartItems = state.cartItems.map((ci) => {
        const latest = state.watches.find((w) => w.id === ci.watch?.id);
        return latest ? { ...ci, watch: latest } : ci;
      });
      saveState();
      renderCatalog();
      renderDirectOrderForm();
      if (state.isCartOpen) renderCartDrawer();
      if (state.isWishlistOpen) renderWishlistDrawer();
      if (state.quickViewWatchId) renderQuickViewModal();
    }

    if (revRes.status === 'fulfilled' && Array.isArray(revRes.value) && revRes.value.length > 0) {
      state.reviews = revRes.value;
      renderReviews();
    }

    if (promoRes.status === 'fulfilled' && Array.isArray(promoRes.value)) {
      state.promoCodes = promoRes.value;
    }

    if (seoRes.status === 'fulfilled' && seoRes.value) {
      const merged = normalizeSiteSettings(seoRes.value, DEFAULT_SITE_SETTINGS);
      state.siteSettings = merged;
      state.adminSettingsDraft = { ...merged };
      state.seoSettings = {
        title: merged.title,
        description: merged.description,
        keywords: merged.keywords,
      };
      state.adminSeoDraftTitle = merged.title;
      state.adminSeoDraftDescription = merged.description;
      state.adminSeoDraftKeywords = merged.keywords;
      applyThemeToDocument(merged.activeTheme);
      applySeoMetaToDocument(state.seoSettings);
      renderHeader();
      renderHero();
      renderCatalog();
      renderDirectOrderForm();
      renderParcelTracker();
      renderReviews();
      renderFaqSection();
      renderFooter();
      renderChatbot();
      if (state.isCartOpen) renderCartDrawer();
      if (state.isAdminOpen) renderAdminModal();
    }

    if (sessionRes.status === 'fulfilled' && sessionRes.value) {
      state.adminAuthenticated = true;
      state.adminUserEmail = sessionRes.value.user?.email || '';
      await refreshAdminProtectedData();
      startAdminLiveSync();
      renderHeader();
    }
  }

  function initApp() {
    clearLegacyCloudLocalStorage();
    const initialTheme = getCachedThemeHint();
    state.siteSettings.activeTheme = initialTheme;
    state.adminSettingsDraft.activeTheme = initialTheme;
    applyThemeToDocument(initialTheme);
    applySeoMetaToDocument(state.seoSettings);
    renderHeader();
    renderHero();
    renderCatalog();
    renderDirectOrderForm();
    renderParcelTracker();
    renderReviews();
    renderFaqSection();
    renderFooter();
    renderChatbot();
    refreshIcons();

    AuraSupabase.onAuthStateChange(async (session) => {
      if (session) {
        state.adminAuthenticated = true;
        state.adminUserEmail = session.user?.email || '';
        await refreshAdminProtectedData();
        startAdminLiveSync();
      } else {
        stopAdminLiveSync();
        state.adminAuthenticated = false;
        state.adminUserEmail = '';
        state.orders = [];
        state.productInteractions = [];
        state.adminAlertsInitialized = false;
        state.adminSeenOrderIds.clear();
        state.adminSeenReviewIds.clear();
      }
      renderHeader();
      if (state.isAdminOpen) renderAdminModal();
    });

    loadCloudStoreData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
