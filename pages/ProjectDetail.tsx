
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PROJECTS } from '../constants';
import { getProjectInsights } from '../services/geminiService';
import { ArrowLeft, Cpu } from 'lucide-react';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = MOCK_PROJECTS.find(p => p.id === id);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(true);

  useEffect(() => {
    if (project) {
      const fetchInsight = async () => {
        setLoadingInsight(true);
        const res = await getProjectInsights(project.title, project.content);
        setAiInsight(res || '');
        setLoadingInsight(false);
      };
      fetchInsight();
    }
  }, [project]);

  if (!project) return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-black">PROJECT NOT FOUND</h1>
    </div>
  );

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 font-black uppercase tracking-widest mb-12 hover:text-[#00FFFF] hover-trigger"
      >
        <ArrowLeft size={20} /> BACK TO GALLERY
      </button>

      {/* Header */}
      <div className="flex flex-col md:flex-row gap-12 mb-20">
        <div className="flex-1">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-none mb-8">
            {project.title.split(' ')[0]} <br />
            <span className="text-[#FF007F]">{project.title.split(' ')[1] || ''}</span>
          </h1>
          <div className="flex flex-wrap gap-3 mb-8">
            {project.tools.map(tool => (
              <span key={tool} className="px-4 py-2 bg-white text-black font-bold uppercase text-xs brutal-border">
                {tool}
              </span>
            ))}
          </div>
        </div>
        <div className="md:w-1/3 flex flex-col justify-end">
          <p className="text-xl font-medium leading-relaxed mb-6 opacity-80">
            {project.content}
          </p>
          <div className="p-6 bg-[#CCFF00] text-black brutal-border brutal-shadow relative">
             <div className="absolute -top-4 -right-4 bg-black text-white p-2">
                <Cpu size={24} />
             </div>
             <h4 className="font-black uppercase tracking-widest text-xs mb-2">AI Design Critique:</h4>
             {loadingInsight ? (
               <div className="animate-pulse space-y-2">
                 <div className="h-4 bg-black/10 rounded w-full"></div>
                 <div className="h-4 bg-black/10 rounded w-3/4"></div>
               </div>
             ) : (
               <p className="text-sm font-bold italic italic-serif">"{aiInsight}"</p>
             )}
          </div>
        </div>
      </div>

      {/* Full Width Image */}
      <div className="w-full brutal-border brutal-shadow-blue mb-20 overflow-hidden">
        <img 
          src={project.thumbnail} 
          alt={project.title} 
          className="w-full max-h-[800px] object-cover"
        />
      </div>

      {/* Grid Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-12 bg-[#1A1A1A] border-4 border-white">
           <h3 className="text-4xl font-black mb-6 uppercase">The Process</h3>
           <p className="text-lg opacity-70 mb-8">
             Starting from raw sketches and conceptual brainstorming, we pushed the boundaries of the grid. 
             Every element was meticulously placed to ensure maximum visual impact while maintaining a functional hierarchy.
           </p>
           <img src={`https://picsum.photos/seed/${project.id}1/800/600`} alt="Process 1" className="w-full grayscale hover:grayscale-0 transition-all duration-500 border-2 border-white" />
        </div>
        <div className="p-12 bg-white text-black border-4 border-black">
           <h3 className="text-4xl font-black mb-6 uppercase">Final Outcome</h3>
           <p className="text-lg opacity-70 mb-8">
             The final result is a testament to the power of high-contrast design. It captures the user's attention instantly and refuses to let go.
           </p>
           <img src={`https://picsum.photos/seed/${project.id}2/800/600`} alt="Outcome 1" className="w-full border-2 border-black" />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
