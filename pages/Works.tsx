
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_PROJECTS } from '../constants';
import { ProjectCategory } from '../types';

const Works: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory | 'ทั้งหมด'>('ทั้งหมด');

  const filteredProjects = filter === 'ทั้งหมด' 
    ? MOCK_PROJECTS 
    : MOCK_PROJECTS.filter(p => p.category === filter);

  const categories: (ProjectCategory | 'ทั้งหมด')[] = ['ทั้งหมด', ...Object.values(ProjectCategory)];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-20">
      <header className="mb-20">
        <h1 className="text-7xl md:text-[8rem] font-black tracking-tighter uppercase mb-12">
          แกลเลอรี <span className="text-[#FF007F]">ผลงาน</span>
        </h1>
        
        {/* Filter Bar */}
        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 font-black text-sm uppercase tracking-widest brutal-border transition-all hover-trigger ${
                filter === cat ? 'bg-[#CCFF00] text-black -translate-y-1 brutal-shadow' : 'bg-transparent text-white border-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredProjects.map((project, index) => (
          <Link 
            key={project.id} 
            to={`/project/${project.id}`}
            className={`group relative hover-trigger transition-all duration-500 ${index % 3 === 1 ? 'md:mt-20' : ''}`}
          >
            <div className="relative brutal-border bg-white overflow-hidden aspect-[4/3] group-hover:brutal-shadow-pink transition-all">
              <img 
                src={project.thumbnail} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                 <span className="text-white font-black text-2xl uppercase tracking-tighter border-4 border-white p-4">ดูรายละเอียด</span>
              </div>
            </div>
            
            <div className="mt-6 flex justify-between items-start">
              <div>
                <h3 className="text-3xl font-black uppercase tracking-tighter group-hover:text-[#00FFFF] transition-colors">{project.title}</h3>
                <p className="text-sm font-bold text-[#FF007F] uppercase tracking-widest">{project.category}</p>
              </div>
              <div className="w-12 h-12 brutal-border bg-[#CCFF00] flex items-center justify-center text-black font-black">
                {index + 1}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Works;
