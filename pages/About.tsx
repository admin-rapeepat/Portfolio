
import React from 'react';
import { Mail, Instagram, Github, Phone, MessageCircle, Facebook, Send, Globe, Terminal, MapPin, ExternalLink } from 'lucide-react';

const About: React.FC = () => {
  const socialCards = [
    { 
      name: 'Facebook', 
      id: 'THE_GALLERY_OFFICIAL', 
      icon: <Facebook size={40} />, 
      color: '#1877F2',
      rotation: 'rotate-[-2deg]'
    },
    { 
      name: 'Line', 
      id: '@DIGITAL_SPACE', 
      icon: <MessageCircle size={40} />, 
      color: '#06C755',
      rotation: 'rotate-[1deg]'
    },
    { 
      name: 'Instagram', 
      id: 'GALLERY.RAW', 
      icon: <Instagram size={40} />, 
      color: '#FF007F',
      rotation: 'rotate-[-1deg]'
    },
    { 
      name: 'Github', 
      id: 'SRC_REPOSITORY', 
      icon: <Github size={40} />, 
      color: '#333',
      rotation: 'rotate-[2deg]'
    }
  ];

  return (
    <div className="min-h-screen pt-40 pb-20 px-6 md:px-20 bg-[#121212] relative overflow-hidden">
      {/* Background Decorative Text */}
      <div className="absolute top-20 left-0 w-full whitespace-nowrap opacity-[0.03] select-none pointer-events-none">
        <span className="text-[25vw] font-black leading-none tracking-tighter">ติดต่อ_คลังข้อมูล_2024</span>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <header className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <span className="px-4 py-2 bg-[#FF007F] text-black font-black text-sm brutal-border uppercase">Direct_Access</span>
            <div className="h-1 flex-1 bg-white/20" />
          </div>
          <h1 className="text-8xl md:text-[12rem] font-black tracking-tighter leading-[0.8] uppercase mb-12">
            มาคุย <br />
            <span className="text-[#CCFF00] drop-shadow-[8px_8px_0px_#FF007F]">กันเถอะ.</span>
          </h1>
          <p className="text-2xl md:text-5xl font-black uppercase text-white/50 max-w-4xl tracking-tight leading-none">
            มีโปรเจกต์ในใจ? หรืออยากร่วมทำลายกฎเกณฑ์ดีไซน์ไปด้วยกัน?
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32">
          {/* Main Contact Bricks */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Phone Brick */}
            <div className="p-10 bg-[#00FFFF] text-black brutal-border brutal-shadow-pink group hover-trigger hover:-translate-y-2 transition-transform">
              <div className="flex justify-between items-start mb-12">
                <Phone size={48} strokeWidth={3} />
                <span className="font-black text-xs border-2 border-black px-2 uppercase">Voice_Comm</span>
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest opacity-60 mb-2">เบอร์โทรศัพท์หลัก</h3>
              <p className="text-3xl font-black tracking-tighter">+66 81 234 5678</p>
            </div>

            {/* Email Brick */}
            <div className="p-10 bg-white text-black brutal-border brutal-shadow-blue group hover-trigger hover:-translate-y-2 transition-transform">
              <div className="flex justify-between items-start mb-12">
                <Mail size={48} strokeWidth={3} />
                <span className="font-black text-xs border-2 border-black px-2 uppercase">Station_Mail</span>
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest opacity-60 mb-2">สอบถามข้อมูล</h3>
              <p className="text-2xl font-black tracking-tighter break-all">HELLO@GALLERY.STUDIO</p>
            </div>

            {/* Location Brick - Large */}
            <div className="md:col-span-2 p-10 bg-[#CCFF00] text-black brutal-border brutal-shadow relative overflow-hidden group hover-trigger">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex gap-6 items-center">
                  <div className="p-6 bg-black text-white brutal-border">
                    <MapPin size={40} />
                  </div>
                  <div>
                    <h3 className="text-4xl font-black uppercase tracking-tighter">กรุงเทพฯ, ไทย</h3>
                    <p className="font-bold uppercase opacity-60 tracking-widest italic">สำนักงานใหญ่ดิจิทัลนอแมด / GMT+7</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 bg-red-600 rounded-full animate-ping" />
                  <span className="font-black text-xl uppercase italic underline decoration-4 decoration-red-600">พร้อมทำงาน</span>
                </div>
              </div>
              {/* Abstract Map Lines Background */}
              <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0 20 L100 80 M20 0 L80 100" stroke="black" strokeWidth="0.5" fill="none" />
                </svg>
              </div>
            </div>
          </div>

          {/* Social Universe Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#1A1A1A] brutal-border p-8 border-dashed border-white/30">
              <h3 className="text-2xl font-black uppercase mb-8 flex items-center gap-3">
                <Terminal className="text-[#00FFFF]" /> ข้อมูลโซเชียล
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {socialCards.map((card) => (
                  <a 
                    key={card.name}
                    href="#"
                    className={`flex items-center justify-between p-6 brutal-border transition-all hover-trigger group ${card.rotation} hover:rotate-0`}
                    style={{ backgroundColor: card.color, color: card.name === 'Github' ? 'white' : 'black' }}
                  >
                    <div className="flex items-center gap-4">
                      {card.icon}
                      <div>
                        <span className="block text-[10px] font-black uppercase opacity-60">{card.name}</span>
                        <span className="text-xl font-black tracking-tighter uppercase">{card.id}</span>
                      </div>
                    </div>
                    <ExternalLink className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Status Card */}
            <div className="p-8 brutal-border bg-[#FF007F] text-black">
               <div className="flex items-center gap-4 mb-4">
                  <Globe className="animate-spin-slow" />
                  <span className="font-black uppercase tracking-widest text-sm">สถานะปัจจุบัน</span>
               </div>
               <h4 className="text-3xl font-black uppercase leading-none">เปิดรับ <br/> โปรเจกต์ใหม่</h4>
               <p className="mt-4 font-bold uppercase text-xs opacity-70">ปริมาณงานปัจจุบัน: 65%</p>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <section className="mt-40 text-center border-8 border-white p-20 relative bg-white text-black">
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#FF007F] brutal-border flex items-center justify-center rotate-12 z-20">
            <Send size={40} className="text-white" />
          </div>
          <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter mb-12 italic leading-none">
            พร้อมที่จะ <br/> <span className="text-[#00FFFF] drop-shadow-[4px_4px_0px_#000]">ลุยหรือยัง?</span>
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-6">
            <button className="bg-black text-white px-12 py-8 text-2xl font-black uppercase brutal-shadow-pink hover-trigger hover:scale-105 transition-transform">
              เริ่มโปรเจกต์ใหม่
            </button>
            <button className="bg-transparent border-4 border-black text-black px-12 py-8 text-2xl font-black uppercase hover:bg-black hover:text-white transition-all hover-trigger">
              ดาวน์โหลดประวัติ
            </button>
          </div>
        </section>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default About;
