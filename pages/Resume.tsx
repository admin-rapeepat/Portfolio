
import React from 'react';
import { MOCK_EXPERIENCES, ADOBE_SKILLS } from '../constants';
import { 
  Award, Code, Terminal, Cpu, User, Quote, HardDrive, 
  Activity, Binary, Box, Star, Layout, Download, 
  ShieldCheck, Zap, Layers, MousePointer2, Command,
  Network, Cpu as CpuIcon, Laptop
} from 'lucide-react';

const Resume: React.FC = () => {
  // Mapping for SimpleIcons slugs
  const iconMap: Record<string, string> = {
    'Photoshop': 'adobephotoshop',
    'Illustrator': 'adobeillustrator',
    'After Effects': 'adobeaftereffects',
    'Premiere Pro': 'adobepremierepro',
    'InDesign': 'adobeindesign'
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen pt-40 pb-20 px-6 md:px-20 bg-[#121212] relative overflow-hidden">
      {/* SCANLINE OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-[60] opacity-[0.05] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] no-print" />
      
      {/* BACKGROUND DECORATION */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-0 overflow-hidden select-none">
        <div className="absolute -top-20 -left-20 text-[30vw] font-black leading-none">ประวัติ</div>
        <div className="absolute -bottom-20 -right-20 text-[30vw] font-black leading-none">ระบบ_V2</div>
      </div>

      <div className="max-w-[1500px] mx-auto relative z-10">
        
        {/* HEADER: SYSTEM STATUS & DOWNLOAD */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center mb-16 bg-white text-black brutal-border brutal-shadow-blue p-2 gap-2 no-print">
           <div className="flex items-center gap-4 bg-black text-white px-6 py-3 flex-grow md:flex-grow-0">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF007F] animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-[#CCFF00]" />
                <div className="w-3 h-3 rounded-full bg-[#00FFFF]" />
              </div>
              <span className="font-black uppercase tracking-[0.2em] text-[10px]">สถานะระบบ: ปกติ // ผู้ดูแล: THE_GALLERY</span>
           </div>
           
           <div className="flex-grow flex items-center px-6 font-mono text-xs opacity-50 overflow-hidden whitespace-nowrap hidden lg:block">
             {">"} กำลังดาวน์โหลดข้อมูลประสบการณ์... สำเร็จ.
           </div>

           <button 
             onClick={handleDownload}
             className="flex items-center justify-center gap-3 bg-[#FF007F] text-white px-8 py-3 font-black text-sm hover:bg-black transition-all hover-trigger brutal-border"
           >
             <Download size={18} /> ดาวน์โหลดประวัติ.PDF
           </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* COLUMN 01: IDENTITY & HISTORY */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* HERO IDENTITY */}
            <header className="relative bg-[#1A1A1A] brutal-border overflow-hidden">
               <div className="grid grid-cols-1 md:grid-cols-12">
                  <div className="md:col-span-5 relative group">
                     <img 
                       src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop" 
                       className="w-full h-full object-cover grayscale contrast-150 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                       alt="The Designer"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent md:hidden" />
                     <div className="absolute bottom-4 left-4 flex gap-2 no-print">
                        <span className="bg-[#CCFF00] text-black px-2 py-0.5 text-[10px] font-black brutal-border">เวอร์ชัน 8.0</span>
                        <span className="bg-white text-black px-2 py-0.5 text-[10px] font-black brutal-border">ใช้งานอยู่</span>
                     </div>
                  </div>
                  <div className="md:col-span-7 p-10 flex flex-col justify-center bg-white text-black relative">
                     <Binary className="absolute top-4 right-4 text-black/5" size={120} />
                     <h1 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-6 relative">
                        สถา<span className="text-[#FF007F] italic">ปัตย์</span><br/>
                        <span className="text-[#00FFFF] drop-shadow-[4px_4px_0px_#000]">ดีไซน์.</span>
                     </h1>
                     <p className="text-xl font-bold uppercase leading-none opacity-60 mb-8 border-l-4 border-black pl-4">
                        ก้าวข้ามขีดจำกัดเพื่อสร้างประสบการณ์ดิจิทัลที่ทรงพลัง.
                     </p>
                     <div className="flex gap-2">
                        <div className="p-3 bg-black text-white brutal-border"><Laptop size={20} /></div>
                        <div className="p-3 bg-black text-white brutal-border"><CpuIcon size={20} /></div>
                        <div className="p-3 bg-black text-white brutal-border"><Network size={20} /></div>
                     </div>
                  </div>
               </div>
            </header>

            {/* WORK HISTORY (TERMINAL STYLE) */}
            <section className="space-y-10">
               <div className="flex items-center gap-6">
                  <h2 className="text-5xl font-black uppercase tracking-tighter flex items-center gap-4">
                     <Terminal className="text-[#CCFF00]" size={40} /> ประวัติการทำงาน
                  </h2>
                  <div className="h-1 flex-1 bg-white/10" />
               </div>

               <div className="space-y-6">
                  {MOCK_EXPERIENCES.map((exp, idx) => (
                    <div key={exp.id} className="group relative">
                       <div className="absolute -left-4 top-0 w-1 h-full bg-[#FF007F] scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                       <div className="bg-[#1A1A1A] brutal-border p-8 hover:bg-white hover:text-black transition-all group hover:brutal-shadow-blue hover-trigger">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                             <div>
                                <span className="text-[#CCFF00] group-hover:text-[#FF007F] font-black text-xs uppercase tracking-widest">{exp.period}</span>
                                <h3 className="text-4xl font-black uppercase tracking-tight leading-none mt-1">{exp.role}</h3>
                                <p className="text-lg font-serif italic opacity-50 mt-1">{exp.company}</p>
                             </div>
                             <div className="text-[10px] font-mono opacity-40 uppercase bg-white/5 p-2 border border-white/10 group-hover:border-black/10">
                                รหัสเซกเมนต์_{idx.toString().padStart(2, '0')}
                             </div>
                          </div>
                          <p className="text-lg font-medium leading-tight opacity-70 group-hover:opacity-100">
                             {exp.description}
                          </p>
                       </div>
                    </div>
                  ))}
               </div>
            </section>
          </div>

          {/* COLUMN 02: DASHBOARD & TOOLKIT */}
          <div className="lg:col-span-4 space-y-10">
            
            {/* TOOL MASTERY (ACTUAL LOGOS) */}
            <div className="p-8 bg-black text-white brutal-border border-white/10 brutal-shadow-pink relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Command size={100} />
               </div>
               <h3 className="text-2xl font-black uppercase mb-10 flex items-center gap-3 border-b-2 border-[#FF007F] pb-4">
                  <Layers className="text-[#CCFF00]" /> ทักษะเครื่องมือ
               </h3>
               
               <div className="grid grid-cols-2 gap-6">
                 {ADOBE_SKILLS.map((skill) => (
                   <div key={skill.name} className="flex flex-col items-center group hover-trigger">
                      <div className="w-16 h-16 brutal-border bg-[#1A1A1A] flex items-center justify-center p-3 group-hover:bg-white group-hover:rotate-6 transition-all shadow-[4px_4px_0px_#FF007F]">
                         <img 
                           src={`https://cdn.simpleicons.org/${iconMap[skill.name] || 'adobe'}/white`} 
                           alt={skill.name}
                           className="w-full h-full object-contain group-hover:invert"
                         />
                      </div>
                      <span className="mt-3 text-[10px] font-black uppercase tracking-widest text-center">{skill.name}</span>
                      <div className="w-full h-1.5 bg-white/10 mt-2 p-[1px]">
                         <div 
                           className="h-full bg-[#00FFFF] transition-all duration-1000" 
                           style={{ width: `${skill.level}%` }}
                         />
                      </div>
                   </div>
                 ))}
               </div>

               <div className="mt-10 p-4 bg-white/5 border border-white/10 text-[9px] font-mono leading-tight opacity-40">
                  ระบบได้รับการปรับปรุง: โหลดสินทรัพย์สำคัญแล้ว...<br/>
                  ความละเอียดพิกเซล: 100% // พื้นที่สี: ADOBE_RGB
               </div>
            </div>

            {/* TECH STACK CHIPS */}
            <div className="p-8 bg-[#CCFF00] text-black brutal-border brutal-shadow relative">
               <h3 className="text-2xl font-black uppercase mb-6 flex items-center gap-3">
                  <Code /> เทคโนโลยีหลัก
               </h3>
               <div className="flex flex-wrap gap-2">
                 {[
                   { name: 'React', slug: 'react' },
                   { name: 'TypeScript', slug: 'typescript' },
                   { name: 'Next.js', slug: 'nextdotjs' },
                   { name: 'Tailwind', slug: 'tailwindcss' },
                   { name: 'Supabase', slug: 'supabase' },
                   { name: 'Three.js', slug: 'threedotjs' },
                   { name: 'Node.js', slug: 'nodedotjs' },
                   { name: 'Figma', slug: 'figma' }
                 ].map(tech => (
                   <span 
                     key={tech.name} 
                     className="flex items-center gap-2 px-3 py-1.5 bg-black text-white text-[10px] font-black uppercase brutal-border hover:bg-[#FF007F] transition-colors cursor-default"
                   >
                     <img src={`https://cdn.simpleicons.org/${tech.slug}/white`} className="w-3 h-3" alt={tech.name} />
                     {tech.name}
                   </span>
                 ))}
               </div>
            </div>

            {/* HALL OF FAME */}
            <div className="p-8 bg-white text-black brutal-border brutal-shadow-blue">
               <h3 className="text-2xl font-black uppercase mb-8 flex items-center gap-3">
                  <Star fill="black" /> ความสำเร็จ
               </h3>
               <div className="space-y-4">
                  {[
                    "Best UI Architecture 2023",
                    "Adobe Creative Certified",
                    "Tech Innovator Nominee",
                    "10+ โครงการระดับองค์กร"
                  ].map((award, i) => (
                    <div key={i} className="flex gap-4 items-start group hover-trigger">
                       <div className="min-w-[32px] h-8 bg-black text-white flex items-center justify-center font-black text-xs brutal-border group-hover:bg-[#FF007F]">
                          {i+1}
                       </div>
                       <p className="font-bold uppercase text-[11px] leading-tight pt-1">
                          {award}
                       </p>
                    </div>
                  ))}
               </div>
            </div>

            {/* STICKER BRICK */}
            <div className="p-10 bg-[#FF007F] text-white brutal-border -rotate-2 hover:rotate-0 transition-transform brutal-shadow group cursor-help no-print">
               <Quote size={40} className="mb-4 opacity-50 group-hover:scale-110 transition-transform" />
               <p className="text-2xl font-black uppercase leading-[0.9] tracking-tighter">
                  "โค้ดคือบทกวี<br/>
                  <span className="text-[#00FFFF]">ดีไซน์คือพลัง.</span>"
               </p>
               <div className="mt-6 h-1 w-12 bg-white" />
            </div>

          </div>
        </div>

        {/* BOTTOM MARQUEE DECORATION */}
        <section className="mt-32 -mx-6 md:-mx-20 py-8 border-y-4 border-white bg-black/50 overflow-hidden flex whitespace-nowrap opacity-30 pointer-events-none no-print">
           <div className="flex animate-[marquee_15s_linear_infinite] gap-12 font-black text-4xl uppercase italic text-white">
             {[...Array(10)].map((_, i) => (
               <span key={i} className="flex items-center gap-8">
                 ระบบ_V2.0 <Activity /> ไร้ข้อผิดพลาด <Zap /> มุ่งเน้นดีไซน์ <Layout /> เข้าถึงผู้ใช้
               </span>
             ))}
           </div>
        </section>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Resume;
