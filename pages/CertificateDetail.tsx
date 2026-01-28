
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_CERTIFICATES } from '../constants';
import { ArrowLeft, Award, Globe, ShieldCheck } from 'lucide-react';

const CertificateDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const cert = MOCK_CERTIFICATES.find(c => c.id === id);

  if (!cert) return <div className="min-h-screen flex items-center justify-center">CERT NOT FOUND</div>;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20 bg-[#121212]">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 font-black uppercase tracking-widest mb-12 hover:text-[#00FFFF] hover-trigger"
      >
        <ArrowLeft size={20} /> BACK TO AWARDS
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="brutal-border brutal-shadow-pink bg-white p-4">
           <img src={cert.image} alt={cert.title} className="w-full h-auto brutal-border" />
        </div>

        <div className="space-y-12">
           <div>
              <span className="bg-[#CCFF00] text-black px-4 py-2 font-black uppercase text-sm brutal-border mb-6 inline-block">
                VERIFIED ACHIEVEMENT
              </span>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none mb-6">
                {cert.title}
              </h1>
              <p className="text-4xl font-serif italic text-[#FF007F] mb-4">{cert.issuer}</p>
              <p className="text-xl font-bold opacity-60">Awarded on: {cert.date}</p>
           </div>

           <div className="p-8 bg-[#1A1A1A] brutal-border brutal-shadow-blue space-y-6">
              <h3 className="text-2xl font-black uppercase tracking-widest flex items-center gap-2">
                 <ShieldCheck className="text-[#00FFFF]" /> Credential Info
              </h3>
              <p className="text-lg opacity-80 leading-relaxed">
                 This certificate validates professional competency in design principles, technical proficiency, and creative implementation as per the standards set by {cert.issuer}.
              </p>
              <div className="flex flex-wrap gap-4 pt-6">
                 <button className="flex-1 bg-white text-black p-4 font-black uppercase brutal-shadow hover-trigger">
                    Online Verification
                 </button>
                 <button className="flex items-center justify-center w-16 bg-[#00FFFF] text-black p-4 brutal-border hover-trigger">
                    <Globe />
                 </button>
              </div>
           </div>

           <div className="flex items-center gap-4 text-sm font-black opacity-30 uppercase">
              <Award /> GLOBAL RECOGNITION ID: {cert.id.toUpperCase()}-7742-X9
           </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateDetail;
