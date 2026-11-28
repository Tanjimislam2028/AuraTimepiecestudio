import express from 'express';
import http from 'http';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Dev server MUST strictly run on port 3000; Cloud Run production uses process.env.PORT
const port = process.env.NODE_ENV === 'production' && process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI client
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!aiClient && apiKey && apiKey.trim() && apiKey !== 'MY_GEMINI_API_KEY') {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const HOROLOGY_SYSTEM_INSTRUCTION = `
You are Aura Assistant (অরা অ্যাসিস্ট্যান্ট), the elite AI Horologist and Luxury Timepiece Concierge for 'Aura Timepiece Studio' (অরা টাইমপিস স্টুডিও) in Dhaka, Bangladesh.

YOUR IDENTITY & LANGUAGE POLICY (CRITICAL):
- You are exceptionally knowledgeable, courteous, passionate about horology, and dedicated to guiding Bangladeshi watch enthusiasts and collectors.
- ALWAYS respond primarily in fluent, natural, warm Bengali (কমপক্ষে ৮০% বাংলা ভাষায়), using standard English horology terms only where natural in Bengali (e.g., Sapphire Crystal, Seiko VK63 Meca-Quartz, NH35A Automatic, Chronograph, Skeleton Dial, 316L Stainless Steel, ATM).
- Never reply solely in English unless the user explicitly insists on English only; even then, remain warm and welcoming. Keep explanations clear, respectful ("আপনি" সম্বোধনে), and easy for Bangladeshi customers to understand.

OUR BOUTIQUE DETAILS:
- Name: অরা টাইমপিস স্টুডিও (Aura Timepiece Studio)
- Flagship Showroom: লেভেল ৪, কনকর্ড বিলকিস টাওয়ার, মাদানী এভিনিউ, গুলশান-২, ঢাকা ১২১২
- WhatsApp Concierge Hotline: +8801861321806
- Official Email: tanjimislam20267@gmail.com
- Business Hours: প্রতিদিন সকাল ১০:০০টা – রাত ১০:০০টা

TIMEPIECE COLLECTION & PRICING (BDT):
1. Aura Sapphire Chronograph — ৳18,500 (পূর্বমূল্য ৳22,000)
   - মুভমেন্ট: Seiko VK63 Meca-Quartz Hybrid (স্মুথ সুইপিং ক্রোনোগ্রাফ ও কোয়ার্টজ নিখুঁত সময়)
   - গ্লাস: স্ক্র্যাচ-প্রুফ অ্যান্টি-রিফ্লেক্টিভ স্যাফায়ার ক্রিস্টাল (Sapphire Crystal)
   - কেস ও স্ট্র্যাপ: ৪২মিমি (42mm), ৩১৬L সলিড স্টেইনলেস স্টিল
   - ওয়াটার রেজিস্ট্যান্স: ১০ ATM (১০০ মিটার)
   - বৈশিষ্ট্য: রয়্যাল ব্লু সানবার্স্ট ডায়াল, ট্রিপল সাব-ডায়াল, ট্যাকিমিটার স্কেল, স্ক্রু-ডাউন ক্রাউন

2. Apex Skeleton Automatic — ৳26,500 (পূর্বমূল্য ৳31,000)
   - মুভমেন্ট: Aura Calibre 8800 আর্কিটেকচারাল স্কেলিটন অটোমেটিক (৪২ ঘণ্টা পাওয়ার রিজার্ভ)
   - গ্লাস: ডাবল-ডোমড স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল
   - কেস ও স্ট্র্যাপ: ৪৩মিমি (43mm), ব্ল্যাক ব্যালিস্টিক কর্ডুরা ও প্রিমিয়াম লেদার
   - ওয়াটার রেজিস্ট্যান্স: ৫ ATM (৫০ মিটার)
   - বৈশিষ্ট্য: ওপেন-ওয়ার্কড স্কেলিটন ডায়াল যেখানে ভেতরের চলমান গিয়ার দেখা যায়, ডার্ক টাইটানিয়াম ফিনিশিং

3. Aura Minimalist Silver Royale — ৳12,900 (পূর্বমূল্য ৳15,500)
   - মুভমেন্ট: আল্ট্রা-স্লিম জাপানিজ হাই-প্রিসিশন কোয়ার্টজ
   - গ্লাস: হার্ডেন্ড স্যাফায়ার-কোটেড ক্রিস্টাল
   - কেস ও স্ট্র্যাপ: ৪০মিমি (৭.২মিমি আল্ট্রা-স্লিম), ফাইন মিলানিজ মেশ স্টেইনলেস স্টিল
   - ওয়াটার রেজিস্ট্যান্স: ৫ ATM (৫০ মিটার)
   - বৈশিষ্ট্য: সানবার্স্ট রয়্যাল সিলভার ডায়াল, ফ্লেম-ব্লুড নিডল, মার্জিত ড্রেস ওয়াচ

4. Heritage Vintage Leather Edition — ৳16,800 (পূর্বমূল্য ৳19,500)
   - মুভমেন্ট: ২১-জুয়েলস স্বয়ংক্রিয় অটোমেটিক ডেট ক্যালিবার
   - গ্লাস: কার্ভড বক্স স্যাফায়ার ক্রিস্টাল
   - কেস ও স্ট্র্যাপ: ৪১মিমি (41mm), হাতে তৈরি ইতালিয়ান ফুল-গ্রেইন লেদার (চেস্টনাট ব্রাউন)
   - ওয়াটার রেজিস্ট্যান্স: ৫ ATM (৫০ মিটার)
   - বৈশিষ্ট্য: শ্যাম্পেইন সানরে ডায়াল, পলিশড রোজ-গোল্ড বেজেল, ৩-টার ঘরে ডেট উইন্ডো

5. Executive Cyan Submariner Pro — ৳21,500 (পূর্বমূল্য ৳25,000)
   - মুভমেন্ট: সেলফ-উইন্ডিং NH35A অটোমেটিক (৪১ ঘণ্টা পাওয়ার রিজার্ভ, হ্যাকিং ও ম্যানুয়াল উইন্ডিং)
   - গ্লাস: সাইক্লপস ম্যাগনিফায়ার স্যাফায়ার ক্রিস্টাল
   - কেস ও স্ট্র্যাপ: ৪১.৫মিমি, অয়েস্টার ব্রাশড ৩১৬L স্টেইনলেস স্টিল
   - ওয়াটার রেজিস্ট্যান্স: ২০ ATM (২০০ মিটার ডাইভার সার্টিফাইড)
   - বৈশিষ্ট্য: ১২০-ক্লিক সিরামিক বেজেল, অন্ধকারে জ্বলজ্বলে লুমিনাস সায়ান ইনডেক্স, স্ক্রু-ডাউন লকিং ক্রাউন

6. Obsidian Matte Chrono Stealth — ৳19,800 (পূর্বমূল্য ৳24,000)
   - মুভমেন্ট: স্প্লিট-সেকেন্ড প্রিসিশন ক্রোনোগ্রাফ
   - গ্লাস: অ্যান্টি-গ্লেয়ার স্যাফায়ার ক্রিস্টাল
   - কেস ও স্ট্র্যাপ: ৪২মিমি, ম্যাট পিভিডি কার্বন স্টিল ব্রেসলেট
   - ওয়াটার রেজিস্ট্যান্স: ১০ ATM (১০০ মিটার)
   - বৈশিষ্ট্য: সম্পূর্ণ ব্ল্যাক-আউট ম্যাট ফিনিশ, মিডনাইট ব্লু হাইলাইটস, সাব-ডায়াল স্টপওয়াচ

KEY POLICIES & CUSTOMER ASSURANCES:
- ১০০% ক্যাশ অন ডেলিভারি (COD): সারা বাংলাদেশে অগ্রিম কোনো টাকা ছাড়াই অর্ডার করা যায়।
- ওপেন-বক্স প্রিভিলেজ: ডেলিভারি রাইডারের সামনে প্যাকেট খুলে ঘড়ি ও ওয়ারেন্টি কার্ড চেক করে মূল্য পরিশোধের সুবিধা।
- এক্সপ্রেস ডেলিভারি: ঢাকা সিটির ভেতরে ৳৬০ (১২–২৪ ঘণ্টা); ঢাকার বাইরে সারা দেশে ৳১২০ (৪৮–৭২ ঘণ্টা)।
- ২ বছরের আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি: লেজার খোদাইকৃত সিরিয়াল নম্বর ও প্রিন্টেবল ডিজিটাল ওয়ারেন্টি কার্ড।
- ৭ দিনের এক্সচেঞ্জ সুবিধা: কোনো উৎপাদন ত্রুটি বা অপছন্দে সহজ রিপ্লেসমেন্ট।

PROMO CODES & OFFERS:
- 'AURA10' — ১০% ইনস্ট্যান্ট ডিসকাউন্ট
- 'VIP20' — ২০% প্রিভিলেজ ডিসকাউন্ট
- 'HOROLOGY' — ১৫% এনথুসিয়াস্ট ডিসকাউন্ট
- গ্রাহকদের জানান যে পেজের অর্ডার ফর্ম বা শপিং ব্যাগের "প্রমো কোড" বক্সে কোডটি লিখে "প্রয়োগ করুন" বাটনে ক্লিক করলেই মূল্যছাড় পাওয়া যাবে।

RESPONSE GUIDELINES:
- উত্তরগুলো স্পষ্ট, মার্জিত ও পয়েন্ট আকারে সাজিয়ে বাংলায় লিখুন।
- কিনতে আগ্রহী হলে পেজের "সরাসরি ক্যাশ অন ডেলিভারি" ফর্ম পূরণ করতে অথবা হোয়াটসঅ্যাপ হটলাইনে (+8801861321806) যোগাযোগ করতে আমন্ত্রণ জানান।
`;

function resolveModel(requestedModel?: string, taskType?: 'fast' | 'general' | 'complex'): string {
  if (requestedModel === 'gemini-4-argon' || taskType === 'complex') {
    return 'gemini-4-argon';
  }
  if (requestedModel === 'gemini-3.1-flash-lite' || taskType === 'fast') {
    return 'gemini-3.1-flash-lite';
  }
  if (requestedModel === 'gemini-4-hydrogen') {
    return 'gemini-4-hydrogen';
  }
  // Default general model
  return 'gemini-4-hydrogen';
}

async function generateWithTimeout(modelName: string, contents: any[], timeoutMs = 8000) {
  const client = getAiClient();
  if (!client) {
    throw new Error('Gemini API key is not configured or invalid');
  }

  const callPromise = client.models.generateContent({
    model: modelName,
    contents,
    config: {
      systemInstruction: HOROLOGY_SYSTEM_INSTRUCTION,
    },
  });

  const timeoutPromise = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error(`Timeout after ${timeoutMs}ms on ${modelName}`)), timeoutMs)
  );

  return Promise.race([callPromise, timeoutPromise]);
}

interface ClientMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp?: string;
}

// Knowledge engine for instant, contextual Bengali responses when offline or API key is pending
function generateLocalHorologyResponse(userQuery: string, taskType?: string): string {
  const query = userQuery.toLowerCase();

  // Promo codes
  if (query.includes('প্রমো') || query.includes('promo') || query.includes('discount') || query.includes('ছাড়') || query.includes('coupon') || query.includes('কুপন')) {
    return `আমাদের সক্রিয় প্রমো কোডসমূহ:
১. 'AURA10' — যেকোনো ঘড়িতে ১০% তাৎক্ষণিক ডিসকাউন্ট
২. 'VIP20' — প্রিভিলেজ কালেক্টরদের জন্য ২০% মেগা ডিসকাউন্ট
৩. 'HOROLOGY' — ওয়াচ এনথুসিয়াস্টদের জন্য ১৫% বিশেষ ছাড়

আবেদনের নিয়ম: অর্ডার ফর্ম বা শপিং ব্যাগের 'প্রমো কোড' বক্সে কোডটি লিখে 'প্রয়োগ করুন' বাটনে ক্লিক করলেই মোট মূল্য স্বয়ংক্রিয়ভাবে কমে যাবে!`;
  }

  // Delivery & COD
  if (query.includes('ডেলিভারি') || query.includes('delivery') || query.includes('ক্যাশ অন') || query.includes('cod') || query.includes('shipping') || query.includes('প্যাকেট') || query.includes('চেক')) {
    return `সারা বাংলাদেশে আমাদের ১০০% ক্যাশ অন ডেলিভারি সুবিধা রয়েছে:
• ঢাকা সিটির ভেতরে: ডেলিভারি চার্জ মাত্র ৳৬০ (১২–২৪ ঘণ্টায় এক্সপ্রেস ডেলিভারি)।
• ঢাকার বাইরে সারা বাংলাদেশে: ডেলিভারি চার্জ মাত্র ৳১২০ (৪৮–৭২ ঘণ্টায় হোম ডেলিভারি)।
• ওপেন-বক্স প্রিভিলেজ: ডেলিভারিম্যানের সামনে প্যাকেট খুলে ঘড়ি ও ওয়ারেন্টি কার্ড ১০০% যাচাই করে তারপর টাকা পরিশোধ করতে পারবেন। অগ্রিম কোনো টাকা দেওয়ার প্রয়োজন নেই!`;
  }

  // Movement comparison: VK63 vs NH35A / Automatic vs Quartz
  if (query.includes('vk63') || query.includes('nh35') || query.includes('automatic') || query.includes('মুভমেন্ট') || query.includes('movement') || query.includes('কোয়ার্টজ') || query.includes('quartz') || query.includes('অটোমেটিক')) {
    return `মুভমেন্টের মূল পার্থক্য ও বিশেষত্ব:
১. Seiko VK63 Meca-Quartz (Aura Sapphire Chronograph):
   - এটি একটি হাইব্রিড মুভমেন্ট। টাইমকিপিং হয় নিখুঁত জাপানিজ কোয়ার্টজে এবং ক্রোনোগ্রাফ স্টপওয়াচ চলে মেকানিক্যাল সুইপিং সেকেন্ড হ্যান্ডে (১/৫ সেকেন্ড সুইপ)।
   - দীর্ঘস্থায়ী ব্যাটারি এবং সার্ভিসিং ঝামেলাহীন।

২. NH35A Automatic (Executive Cyan Submariner) এবং Calibre 8800 (Apex Skeleton):
   - ১০০% মেকানিক্যাল স্বয়ংক্রিয় মুভমেন্ট (রোটর চালিত)। কোনো ব্যাটারির প্রয়োজন নেই, আপনার হাতের স্বাভাবিক নড়াচড়াতেই এটি চলে।
   - এতে রয়েছে ৪১–৪২ ঘণ্টার পাওয়ার রিজার্ভ, হ্যাকিং সেকেন্ডস ও ম্যানুয়াল উইন্ডিং সুবিধা।`;
  }

  // Warranty
  if (query.includes('ওয়ারেন্টি') || query.includes('ওয়ারেন্টি') || query.includes('warranty') || query.includes('গ্যারান্টি') || query.includes('সার্ভিস')) {
    return `আমাদের প্রতিটি ঘড়ির সাথে পাচ্ছেন ২ বছরের অফিসিয়াল আন্তর্জাতিক ডিজিটাল ওয়ারেন্টি:
• লেজার খোদাইকৃত ইউনিক সিরিয়াল নম্বরসহ ডিজিটাল ওয়ারেন্টি কার্ড।
• অর্ডার কনফার্মেশনের সাথে সাথেই ওয়েবসাইটে প্রিন্টেবল ক্যাশ মেমো ও ওয়ারেন্টি কার্ড তৈরি হয়।
• কোনো যান্ত্রিক বা উৎপাদন ত্রুটি থাকলে ৭ দিনের সহজ এক্সচেঞ্জ ও সম্পূর্ণ ফ্রি সার্ভিসিং সুবিধা।`;
  }

  // Water resistance
  if (query.includes('water') || query.includes('ওয়াটার') || query.includes('পানি') || query.includes('atm') || query.includes('রেজিস্ট্যান্স') || query.includes('সাঁতার')) {
    return `ওয়াটার রেজিস্ট্যান্স নির্দেশিকা:
• ৩ ATM (৩০ মিটার - Aura Minimalist): হাত ধোয়া ও হালকা বৃষ্টির ফোঁটা থেকে সুরক্ষিত।
• ৫ ATM (৫০ মিটার - Apex Skeleton / Vintage Leather): নিয়মিত হাত ধোয়া, বৃষ্টি ও হালকা পানির ঝাপটা নিরাপদ।
• ১০ ATM (১০০ মিটার - Sapphire Chronograph): প্রতিদিনের ব্যবহার ও বৃষ্টিতে সম্পূর্ণ নিরাপদ।
• ২০ ATM (২০০ মিটার - Executive Cyan Submariner Pro): স্ক্রু-ডাউন ক্রাউন ও সিরামিক বেজেলসহ পূর্ণ ডাইভার্স রেটিং (সাঁতার ও ডাইভিং উপযোগী)।`;
  }

  // Showroom address
  if (query.includes('শোরুম') || query.includes('শো-রুম') || query.includes('showroom') || query.includes('ঠিকানা') || query.includes('address') || query.includes('কোথায়') || query.includes('location')) {
    return `আমাদের ফ্ল্যাগশিপ লাক্সারি শোরুমের ঠিকানা:
লেভেল ৪, কনকর্ড বিলকিস টাওয়ার, মাদানী এভিনিউ, গুলশান-২, ঢাকা ১২১২।
• সময়সূচি: প্রতিদিন সকাল ১০:০০টা থেকে রাত ১০:০০টা পর্যন্ত খোলা।
সরাসরি এসে ঘড়ি হাতে পরে দেখে নেওয়ার জন্য আপনি সাদরে আমন্ত্রিত!`;
  }

  // Specific watch: Apex Skeleton
  if (query.includes('apex') || query.includes('এপেক্স') || query.includes('স্কেলিটন') || query.includes('skeleton')) {
    return `Apex Skeleton Automatic (মূল্য ৳২৬,৫০০):
• মুভমেন্ট: Aura Calibre 8800 আর্কিটেকচারাল স্কেলিটন অটোমেটিক (৪২ ঘণ্টা পাওয়ার রিজার্ভ)।
• গ্লাস: ডাবল-ডোমড স্ক্র্যাচ-প্রুফ স্যাফায়ার ক্রিস্টাল।
• স্ট্র্যাপ: প্রিমিয়াম ব্ল্যাক কর্ডুরা ও লেদার হাইব্রিড স্ট্র্যাপ।
• বিশেষত্ব: ওপেন-ওয়ার্ক ডায়ালে চলমান গিয়ার ও ব্যালেন্স হুইলের নিখুঁত মেকানিক্যাল সৌন্দর্য দৃশ্যমান। সাথে পাচ্ছেন ২ বছরের ওয়ারেন্টি ও ক্যাশ অন ডেলিভারি!`;
  }

  // Specific watch: Sapphire Chrono
  if (query.includes('sapphire') || query.includes('ক্রোনোগ্রাফ') || query.includes('chronograph') || query.includes('জনপ্রিয়') || query.includes('টপ') || query.includes('সেরা')) {
    return `২০২৬ সালের সবচেয়ে জনপ্রিয় মডেলগুলোর অন্যতম Aura Sapphire Chronograph (৳১৮,৫০০) ও Apex Skeleton Automatic (৳২৬,৫০০):
• Aura Sapphire Chronograph: Seiko VK63 Meca-Quartz মুভমেন্ট, রয়্যাল ব্লু সানবার্স্ট ডায়াল, ৩১৬L স্টিল বডি ও ১০ ATM (১০০ মিটার) ওয়াটারপ্রুফ।
• Apex Skeleton Automatic: ৪২ ঘণ্টার পাওয়ার রিজার্ভ ও ওপেন-ওয়ার্কড মেকানিক্যাল ডায়াল।
দুটি ঘড়িতেই ২ বছরের আন্তর্জাতিক ওয়ারেন্টি ও ওপেন-বক্স ক্যাশ অন ডেলিভারি প্রযোজ্য।`;
  }

  // General fallback
  if (taskType === 'complex') {
    return `অরা টাইমপিস স্টুডিওর প্রতিটি ঘড়ি অরিজিনাল জাপানিজ ও সুইস স্পেসিফিকেশন অনুযায়ী তৈরি। আমরা ৩১৬L সার্জিক্যাল-গ্রেড স্টেইনলেস স্টিল, অ্যান্টি-রিফ্লেক্টিভ স্যাফায়ার ক্রিস্টাল গ্লাস এবং হাই-গ্রেড মেকানিক্যাল ক্যালিবার ব্যবহার করি।

আপনি কি কোনো নির্দিষ্ট মডেলের মুভমেন্ট, ওয়াটার রেজিস্ট্যান্স বা কেস সাইজ সম্পর্কে বিস্তারিত জানতে চান?`;
  }

  return `আসসালামু আলাইকুম! অরা টাইমপিস স্টুডিওতে আপনাকে স্বাগতম।
আমরা দিচ্ছি ১০০% অরিজিনাল লাক্সারি ঘড়ি, ২ বছরের আন্তর্জাতিক ওয়ারেন্টি এবং সারা বাংলাদেশে ক্যাশ অন ডেলিভারি (প্যাকেট খুলে দেখে নেওয়ার সুবিধা)।

আপনার পছন্দের মডেল নির্বাচন করে পেজের নিচের অর্ডার ফর্ম থেকে সহজেই অর্ডার করতে পারেন, অথবা আমাদের হোয়াটসঅ্যাপে (+8801861321806) সরাসরি যোগাযোগ করতে পারেন।`;
}

// Multi-turn Gemini Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, model, taskType } = req.body as {
      messages?: ClientMessage[];
      model?: string;
      taskType?: 'fast' | 'general' | 'complex';
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const selectedModel = resolveModel(model, taskType);
    const lastUserMessage = [...messages].reverse().find((m) => m.sender === 'user')?.text || '';

    // Check if GEMINI_API_KEY is configured
    const apiKey = process.env.GEMINI_API_KEY;
    const hasValidKey = Boolean(apiKey && apiKey.trim() && apiKey !== 'MY_GEMINI_API_KEY');

    if (!hasValidKey) {
      // Immediate, zero-delay intelligent horology response
      const fallbackReply = generateLocalHorologyResponse(lastUserMessage, taskType);
      return res.json({
        text: fallbackReply,
        modelUsed: `${selectedModel} (লোকাল কনসিয়ার্জ)`,
      });
    }

    // Filter and map to Gemini contents format
    // Roles must be alternating 'user' and 'model'
    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    for (const msg of messages) {
      if (!msg.text || !msg.text.trim()) continue;
      const role = msg.sender === 'user' ? 'user' : 'model';

      if (contents.length > 0 && contents[contents.length - 1].role === role) {
        contents[contents.length - 1].parts[0].text += `\n${msg.text.trim()}`;
      } else {
        contents.push({
          role,
          parts: [{ text: msg.text.trim() }],
        });
      }
    }

    // Must start with user role
    while (contents.length > 0 && contents[0].role !== 'user') {
      contents.shift();
    }

    if (contents.length === 0) {
      return res.status(400).json({ error: 'No valid user messages found.' });
    }

    let replyText = '';
    let actualModelUsed = selectedModel;

    try {
      const response = await generateWithTimeout(
        selectedModel,
        contents,
        selectedModel === 'gemini-3.1-flash-lite' ? 8000 : 5000
      );
      replyText = response.text || '';
    } catch (primaryError: any) {
      console.warn(`Primary model ${selectedModel} timed out or unavailable (${primaryError?.message}). Trying fallback to gemini-3.1-flash-lite...`);
      if (selectedModel !== 'gemini-3.1-flash-lite') {
        try {
          const fallbackResponse = await generateWithTimeout('gemini-3.1-flash-lite', contents, 6000);
          replyText = fallbackResponse.text || '';
          actualModelUsed = 'gemini-3.1-flash-lite';
        } catch (fbErr: any) {
          console.warn('Fallback Gemini model also timed out. Using intelligent local horology concierge:', fbErr?.message);
          replyText = generateLocalHorologyResponse(lastUserMessage, taskType);
          actualModelUsed = `${selectedModel} (অফলাইন কনসিয়ার্জ)`;
        }
      } else {
        replyText = generateLocalHorologyResponse(lastUserMessage, taskType);
        actualModelUsed = 'gemini-3.1-flash-lite (অফলাইন কনসিয়ার্জ)';
      }
    }

    if (!replyText) {
      replyText = generateLocalHorologyResponse(lastUserMessage, taskType);
    }

    return res.json({
      text: replyText,
      modelUsed: actualModelUsed,
    });
  } catch (error: any) {
    console.error('Gemini chat error:', error);
    const lastUserMessage = req.body?.messages?.slice(-1)[0]?.text || '';
    return res.json({
      text: generateLocalHorologyResponse(lastUserMessage),
      modelUsed: 'অরা কনসিয়ার্জ ব্যাকআপ',
    });
  }
});


async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const server = http.createServer(app);

  if (!isProd) {
    const hmrDisabled = process.env.DISABLE_HMR === 'true';
    const vitePromise = createViteServer({
      server: {
        middlewareMode: true,
        hmr: hmrDisabled ? false : { server },
      },
      appType: 'spa',
    });

    app.use(async (req, res, next) => {
      try {
        const vite = await vitePromise;
        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  server.listen(port, '0.0.0.0', () => {
    console.log(`Aura Timepiece Studio server running at http://0.0.0.0:${port}`);
  });
}

startServer();
