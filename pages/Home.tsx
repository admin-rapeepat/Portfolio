
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PROJECTS } from '../constants';
import { getCreativeTagline } from '../services/geminiService';
import { ArrowRight, Zap, Star, Layout, Scissors } from 'lucide-react';

const Home: React.FC = () => {
  const [tagline, setTagline] = useState('ดีไซน์ไร้กฎเกณฑ์');
  const featuredWork = MOCK_PROJECTS.find(p => p.featured) || MOCK_PROJECTS[0];

  useEffect(() => {
    const fetchTagline = async () => {
      const res = await getCreativeTagline('The Gallery');
      setTagline(res || 'ดีไซน์ไร้กฎเกณฑ์');
    };
    fetchTagline();
  }, []);

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-20 overflow-x-hidden bg-[#121212]">
      {/* Dynamic Marquee */}
      <div className="bg-[#CCFF00] py-4 border-y-4 border-black overflow-hidden flex whitespace-nowrap mb-12 rotate-[-1deg] scale-105 z-20 relative">
        <div className="flex animate-[marquee_20s_linear_infinite] gap-12 text-black font-black text-2xl uppercase italic">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="flex items-center gap-4">
              <Zap fill="black" /> NEO-BRUTALISM <Star fill="black" /> BOLD PIXELS <Layout fill="black" /> THE DIGITAL GALLERY
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Hero Section */}
      <section className="relative px-6 md:px-20 flex flex-col items-start gap-12 mb-40">
        <div className="relative z-10 w-full">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8">
            <h1 className="text-[15vw] md:text-[18vw] font-serif font-black leading-[0.75] tracking-tighter text-white select-none">
              ดิบ <br />
              <span className="text-[#FF007F] italic drop-shadow-[15px_15px_0px_#00FFFF]">เถื่อน</span>
            </h1>
            <div className="flex flex-col items-start md:items-end gap-6 mb-8">
               <div className="w-48 h-48 brutal-border bg-[#00FFFF] brutal-shadow p-6 rotate-12 flex items-center justify-center">
                  <p className="text-black font-black text-center text-3xl leading-none uppercase">2024<br/>ขุมพลัง<br/>สร้างสรรค์</p>
               </div>
               <div className="bg-white text-black p-4 brutal-border font-black text-xl uppercase -rotate-3">
                  กล้าที่จะต่าง
               </div>
            </div>
          </div>
          
          <div className="mt-16 flex flex-col md:flex-row gap-12 items-start max-w-7xl">
             <p className="text-2xl md:text-5xl font-black uppercase text-[#CCFF00] max-w-3xl leading-none tracking-tighter">
               {tagline}
             </p>
             <div className="hidden md:block h-2 w-full bg-white self-center flex-1" />
          </div>
        </div>
        
        {/* Floating Interactive Image Section */}
        <div className="relative w-full h-[500px] md:h-[800px] mt-24">
           {/* Background Image Wrapper */}
           <div className="absolute top-0 right-0 w-full md:w-4/5 h-full brutal-border brutal-shadow-blue overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1600&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#FF007F]/20 group-hover:bg-transparent transition-colors pointer-events-none" />
              <div className="absolute top-10 left-10 text-white font-black text-6xl opacity-20 pointer-events-none uppercase">Brutal_Core</div>
           </div>
           
           {/* Foreground Floating Card */}
           <div className="absolute -bottom-10 left-0 md:left-20 w-64 md:w-96 p-8 bg-white text-black brutal-border brutal-shadow-pink z-20 rotate-[-5deg]">
              <div className="flex justify-between items-start mb-6">
                 <h3 className="text-4xl font-black leading-none uppercase tracking-tighter">เริ่ม.<br/>2024</h3>
                 <Scissors className="text-[#FF007F]" size={40} />
              </div>
              <p className="font-bold uppercase text-sm leading-tight opacity-70 mb-8 italic">
                ปฏิเสธความสะอาดตาที่น่าเบื่อ ยอมรับพลังงานดิบของความโกลาหลแบบดิจิทัล
              </p>
              <div className="flex gap-2">
                 <div className="w-3 h-3 bg-black rounded-full" />
                 <div className="w-3 h-3 bg-[#FF007F] rounded-full" />
                 <div className="w-3 h-3 bg-[#00FFFF] rounded-full" />
              </div>
           </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-0 border-y-8 border-white mb-40">
         <div className="p-12 border-b-8 md:border-b-0 md:border-r-8 border-white group hover:bg-[#CCFF00] transition-colors hover-trigger">
            <span className="block text-8xl font-black mb-4 group-hover:text-black">12+</span>
            <span className="block text-2xl font-black uppercase group-hover:text-black">โครงการ_ที่ทำสำเร็จ</span>
         </div>
         <div className="p-12 border-b-8 md:border-b-0 md:border-r-8 border-white group hover:bg-[#00FFFF] transition-colors hover-trigger">
            <span className="block text-8xl font-black mb-4 group-hover:text-black">04</span>
            <span className="block text-2xl font-black uppercase group-hover:text-black">รางวัล_ที่ได้รับ</span>
         </div>
         <div className="p-12 group hover:bg-[#FF007F] transition-colors hover-trigger">
            <span className="block text-8xl font-black mb-4 group-hover:text-black">01</span>
            <span className="block text-2xl font-black uppercase group-hover:text-black">วิสัยทัศน์_ชัดเจน</span>
         </div>
      </section>

      {/* Featured Project Section */}
      <section className="px-6 md:px-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <h2 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-none underline decoration-8 decoration-[#CCFF00]">
             ผลงาน_<span className="text-[#00FFFF]">คัดสรร</span>
          </h2>
          <Link to="/works" className="group flex items-center gap-6 p-8 bg-[#FF007F] text-black font-black text-2xl brutal-shadow-blue hover-trigger hover:translate-x-4 transition-all uppercase">
            ดูทั้งหมด <ArrowRight size={32} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border-8 border-white">
          <div className="md:col-span-8 group relative overflow-hidden h-[500px] md:h-[750px]">
            <img 
              src={featuredWork.thumbnail} 
              alt={featuredWork.title} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors" />
          </div>
          <div className="md:col-span-4 p-12 flex flex-col justify-center bg-white text-black z-10">
             <div className="mb-10">
                <span className="text-sm font-black text-[#FF007F] uppercase tracking-widest mb-4 block underline">กรณีศึกษา_001</span>
                <h3 className="text-6xl md:text-8xl font-black leading-none tracking-tighter uppercase mb-6">{featuredWork.title}</h3>
                <p className="text-xl font-bold leading-tight uppercase opacity-60">
                  {featuredWork.category} | {featuredWork.tools.join(' / ')}
                </p>
             </div>
             <Link 
              to={`/project/${featuredWork.id}`}
              className="bg-black text-white p-8 font-black uppercase tracking-widest text-center brutal-shadow-pink active:translate-x-1 active:translate-y-1 active:shadow-none transition-all hover-trigger text-3xl"
             >
               เจาะลึก
             </Link>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="mt-40 bg-[#CCFF00] py-40 px-6 text-black border-y-8 border-black text-center overflow-hidden relative">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none select-none text-[30rem] font-black leading-none tracking-tighter translate-y-20">ติดต่อ</div>
         <div className="max-w-7xl mx-auto relative z-10">
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter uppercase mb-16 italic">พร้อมสำหรับ_<span className="underline decoration-8 decoration-black">อนาคตหรือยัง?</span></h2>
            <Link to="/about" className="inline-block bg-black text-white p-10 text-4xl font-black brutal-shadow-blue uppercase hover:rotate-3 transition-transform hover-trigger">
               เริ่มต้นบทสนทนา
            </Link>
         </div>
      </section>
    </div>
  );
};

export default Home;
