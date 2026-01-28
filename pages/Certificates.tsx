
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_CERTIFICATES } from '../constants';
import { Award, ExternalLink, Search, Eye } from 'lucide-react';

const Certificates: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20 bg-[#121212]">
      <header className="mb-24 flex flex-col md:flex-row justify-between items-start gap-8">
        <div>
          <h1 className="text-7xl md:text-[8rem] font-black tracking-tighter uppercase leading-none">
            AW<span className="text-[#00FFFF]">ARDS</span>
          </h1>
          <p className="text-xl font-bold text-[#FF007F] tracking-widest mt-4 flex items-center gap-3">
            <Award className="inline-block" /> PROOF_OF_EXCELLENCE.JSON
          </p>
        </div>
        <div className="max-w-md text-right hidden md:block">
           <p className="text-lg font-bold opacity-50 uppercase tracking-tighter">
             Verified achievements from industry leaders. Click on any certificate to inspect credentials.
           </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {MOCK_CERTIFICATES.map((cert) => (
          <Link 
            key={cert.id} 
            to={`/certificate/${cert.id}`}
            className="group relative flex flex-col bg-[#1A1A1A] brutal-border transition-all hover:-translate-y-4 hover:brutal-shadow-blue hover-trigger"
          >
            {/* Visual Header */}
            <div className="h-64 overflow-hidden border-b-4 border-black relative">
              <img 
                src={cert.image} 
                alt={cert.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="bg-white text-black p-4 brutal-border flex items-center gap-2 font-black uppercase">
                    <Eye /> VIEW DETAILS
                 </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-8 flex flex-col flex-1">
              <div className="mb-8">
                <span className="text-xs font-black text-[#CCFF00] tracking-widest uppercase mb-2 block">{cert.date}</span>
                <h3 className="text-3xl font-black uppercase leading-[0.9] mb-4 group-hover:text-[#00FFFF] transition-colors">{cert.title}</h3>
                <p className="text-xl font-serif italic opacity-70">{cert.issuer}</p>
              </div>
              
              <div className="mt-auto flex justify-between items-center pt-8 border-t-2 border-white/10">
                <div className="w-10 h-10 bg-white flex items-center justify-center brutal-border text-black">
                   <Award size={20} />
                </div>
                <span className="text-xs font-black uppercase tracking-widest opacity-40">Ref_No: CERT-{cert.id.toUpperCase()}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Decorative Marquee Footer */}
      <section className="mt-40 p-20 border-8 border-dashed border-[#FF007F] text-center flex flex-col items-center">
         <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-10 leading-none">NEVER<br/><span className="text-[#CCFF00]">SETTLE</span></h2>
         <p className="text-xl font-bold max-w-2xl opacity-80 uppercase leading-none">
           Collecting experiences like artifacts in a digital museum.
         </p>
      </section>
    </div>
  );
};

export default Certificates;
