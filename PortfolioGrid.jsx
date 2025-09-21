import React, { useState } from 'react';
import { portfolioProjects, blenderLogo } from '../data/mock';
import { ExternalLink, Calendar, Clock, Layers } from 'lucide-react';
import ImageComparison from './ImageComparison';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const PortfolioGrid = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen py-16 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <img 
              src={blenderLogo} 
              alt="Blender Logo" 
              className="w-16 h-16 mr-4 opacity-80"
            />
            <h2 className="text-5xl font-bold text-white">
              3D <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Portfolio</span>
            </h2>
          </div>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto">
            Blender ilə yaradılmış 3D modellər, animasiyalar və vizualizasiyalar
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 gap-8">
          {portfolioProjects.map((project, index) => (
            <Card 
              key={project.id}
              className="group bg-gray-900/50 border-gray-700 hover:border-blue-500/50 transition-all duration-300 overflow-hidden backdrop-blur-sm"
            >
              <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                {/* Image Section */}
                <div className="lg:w-1/2 relative overflow-hidden">
                  <img
                    src={project.beforeImage}
                    alt={project.name}
                    className="w-full h-80 lg:h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <Button
                    onClick={() => openProject(project)}
                    className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white"
                    size="sm"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ətraflı
                  </Button>
                </div>

                {/* Content Section */}
                <div className={`lg:w-1/2 p-8 relative ${
                  index % 2 === 0 ? 'bg-gradient-to-r' : 'bg-gradient-to-l'
                } from-gray-800 to-gray-900`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20" />
                  <div className="relative z-10">
                    <Badge variant="outline" className="mb-4 border-blue-500 text-blue-400">
                      {project.category}
                    </Badge>
                    
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Project Info */}
                    <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {project.year}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {project.duration}
                      </div>
                      <div className="flex items-center">
                        <Layers className="w-4 h-4 mr-2" />
                        {project.software.length} alət
                      </div>
                    </div>

                    {/* Software Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.software.map((software, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className="bg-blue-900/30 text-blue-300 border-blue-800"
                        >
                          {software}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal for Image Comparison */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl w-full bg-gray-900 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-gray-700">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">{selectedProject.title}</h3>
                <Button
                  onClick={closeProject}
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </Button>
              </div>
            </div>
            <div className="p-6">
              <ImageComparison
                beforeImage={selectedProject.beforeImage}
                afterImage={selectedProject.afterImage}
                beforeLabel="Viewport"
                afterLabel="Render"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioGrid;