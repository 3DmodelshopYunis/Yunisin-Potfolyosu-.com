import React from 'react';
import { aboutInfo, contactInfo, blenderLogo } from '../data/mock';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Mail, Youtube, Code, Award, Sparkles } from 'lucide-react';

const AboutSection = () => {
  return (
    <div className="min-h-screen py-16 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <img 
              src={blenderLogo} 
              alt="Blender Logo" 
              className="w-12 h-12 mr-4 opacity-80"
            />
            <h2 className="text-4xl font-bold text-white">
              Haqqımda
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Personal Info */}
          <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm p-8">
            <div className="text-center mb-8">
              <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">Y</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{aboutInfo.name}</h3>
              <p className="text-blue-400 text-lg font-medium">{aboutInfo.title}</p>
              <div className="flex items-center justify-center mt-4">
                <Award className="w-5 h-5 text-yellow-500 mr-2" />
                <span className="text-gray-300">{aboutInfo.experience} təcrübə</span>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-blue-400" />
                  Mənim Haqqımda
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {aboutInfo.description}
                </p>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Əlaqə</h4>
                <div className="space-y-3">
                  <a 
                    href={`mailto:${contactInfo.email}`}
                    className="flex items-center text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Mail className="w-5 h-5 mr-3" />
                    {contactInfo.email}
                  </a>
                  <a 
                    href={contactInfo.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-300 hover:text-red-400 transition-colors"
                  >
                    <Youtube className="w-5 h-5 mr-3" />
                    YouTube Kanalım
                  </a>
                </div>
              </div>
            </div>
          </Card>

          {/* Right Column - Skills & Software */}
          <div className="space-y-8">
            {/* Skills */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm p-8">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center">
                <Code className="w-6 h-6 mr-3 text-green-400" />
                Bacarıqlarım
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {aboutInfo.skills.map((skill, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-green-900/30 text-green-300 border-green-800 justify-center py-2"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Software */}
            <Card className="bg-gray-900/50 border-gray-700 backdrop-blur-sm p-8">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center">
                <img 
                  src={blenderLogo} 
                  alt="Blender" 
                  className="w-6 h-6 mr-3 opacity-80"
                />
                İstifadə Etdiyim Proqramlar
              </h4>
              <div className="space-y-3">
                {aboutInfo.software.map((software, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-800/50 rounded-lg p-3"
                  >
                    <span className="text-gray-300 font-medium">{software}</span>
                    <div className="flex space-x-1">
                      {Array.from({ length: 5 }, (_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < (software.includes('Blender') ? 5 : 4)
                              ? 'bg-blue-500'
                              : 'bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-700 backdrop-blur-sm p-8 text-center">
              <h4 className="text-xl font-bold text-white mb-4">
                Birlikdə İşləyək!
              </h4>
              <p className="text-gray-300 mb-6">
                3D modelləmə layihələriniz üçün mənimlə əlaqə saxlayın
              </p>
              <Button 
                asChild
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
              >
                <a href={`mailto:${contactInfo.email}`}>
                  <Mail className="w-5 h-5 mr-2" />
                  İndi Əlaqə Saxlayın
                </a>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;