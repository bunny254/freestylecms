import { useState } from 'react';
import { MapPin, Maximize2, BedDouble, Bath, Calendar, ArrowRight, X } from 'lucide-react';
import { siteConfig } from '@/config';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof siteConfig.projects.items[0] | null>(null);

  return (
    <section id="projects" className="py-20 lg:py-32 bg-white">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-cyan-100 text-cyan-700 rounded-full text-sm font-medium mb-4">
            {siteConfig.projects.title}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {siteConfig.projects.subtitle}
          </h2>
          <p className="text-lg text-slate-600">
            {siteConfig.projects.description}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.projects.items.map((project, index) => (
            <div
              key={index}
              className="group relative bg-slate-50 rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={`/${project.image}.jpg`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-medium rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* View Button */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <Maximize2 size={18} className="text-slate-900" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                  <MapPin size={14} />
                  {project.location}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 text-sm line-clamp-2 mb-4">
                  {project.description}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Maximize2 size={14} />
                    {project.stats.sqft} sqft
                  </span>
                  <span className="flex items-center gap-1">
                    <BedDouble size={14} />
                    {project.stats.beds}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath size={14} />
                    {project.stats.baths}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-colors"
          >
            Start Your Project
            <ArrowRight size={18} />
          </a>
        </div>
      </div>

      {/* Project Detail Dialog */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
          {selectedProject && (
            <>
              {/* Image */}
              <div className="relative aspect-video">
                <img
                  src={`/${selectedProject.image}.jpg`}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  <X size={20} className="text-slate-900" />
                </button>
                <div className="absolute bottom-4 left-4">
                  <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-slate-900 text-sm font-medium rounded-full">
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <DialogHeader className="mb-6">
                  <div className="flex items-center gap-2 text-slate-500 text-sm mb-2">
                    <MapPin size={16} />
                    {selectedProject.location}
                  </div>
                  <DialogTitle className="text-2xl lg:text-3xl font-bold text-slate-900">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>

                <p className="text-slate-600 leading-relaxed mb-8">
                  {selectedProject.description}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  <div className="bg-slate-50 rounded-xl p-4 text-center">
                    <Maximize2 size={24} className="mx-auto mb-2 text-emerald-600" />
                    <div className="text-lg font-bold text-slate-900">{selectedProject.stats.sqft}</div>
                    <div className="text-sm text-slate-500">Square Feet</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 text-center">
                    <BedDouble size={24} className="mx-auto mb-2 text-emerald-600" />
                    <div className="text-lg font-bold text-slate-900">{selectedProject.stats.beds}</div>
                    <div className="text-sm text-slate-500">Bedrooms</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 text-center">
                    <Bath size={24} className="mx-auto mb-2 text-emerald-600" />
                    <div className="text-lg font-bold text-slate-900">{selectedProject.stats.baths}</div>
                    <div className="text-sm text-slate-500">Bathrooms</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 text-center">
                    <Calendar size={24} className="mx-auto mb-2 text-emerald-600" />
                    <div className="text-lg font-bold text-slate-900">{selectedProject.stats.year}</div>
                    <div className="text-sm text-slate-500">Completed</div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedProject(null);
                    setTimeout(() => {
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="block w-full py-4 bg-slate-900 text-white text-center rounded-xl font-semibold hover:bg-slate-800 transition-colors"
                >
                  Discuss a Similar Project
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
