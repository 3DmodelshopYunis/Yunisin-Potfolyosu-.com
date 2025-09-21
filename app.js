import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AnimatedBackground from "./components/AnimatedBackground";
import PortfolioGrid from "./components/PortfolioGrid";
import AboutSection from "./components/AboutSection";
import { blenderLogo } from "./data/mock";

const Header = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src={blenderLogo} 
              alt="Blender Logo" 
              className="w-8 h-8 mr-3 opacity-80"
            />
            <h1 className="text-xl font-bold text-white">
              Yunis <span className="text-blue-400">3D</span>
            </h1>
          </div>
          <div className="flex space-x-6">
            <a 
              href="#portfolio" 
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Portfolio
            </a>
            <a 
              href="#about" 
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Haqqımda
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const HeroSection = () => {
  return (
    <div className="min-h-screen flex items-center justify-center relative z-10 px-4">
      <div className="text-center max-w-4xl mx-auto">
        <div className="flex items-center justify-center mb-8">
          <img 
            src={blenderLogo} 
            alt="Blender Logo" 
            className="w-20 h-20 mr-6 opacity-80 animate-pulse"
          />
          <div>
            <h1 className="text-6xl lg:text-8xl font-bold text-white mb-4">
              Yunis <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">3D</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 font-light">
              Blender ilə Yaradılan 3D Dünyalar
            </p>
          </div>
        </div>
        
        <p className="text-gray-400 text-lg lg:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
          2.5 illik təcrübə ilə 3D modelləmə, animasiya və vizualizasiya sahələrində 
          yaradıcı həllərim ilə tanışın
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#portfolio"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
          >
            Portfolioma Bax
          </a>
          <a
            href="#about"
            className="border border-gray-600 hover:border-blue-500 text-gray-300 hover:text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105"
          >
            Məni Tanı
          </a>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center mb-4">
          <img 
            src={blenderLogo} 
            alt="Blender Logo" 
            className="w-6 h-6 mr-2 opacity-60"
          />
          <p className="text-gray-400">
            © 2024 Yunis 3D Portfolio. Blender ilə yaradılmışdır.
          </p>
        </div>
        <p className="text-gray-500 text-sm">
          Bütün 3D modellər və render işləri mənim tərəfimdən yaradılmışdır.
        </p>
      </div>
    </footer>
  );
};

const Home = () => {
  return (
    <div className="relative min-h-screen bg-gray-900">
      <AnimatedBackground />
      <Header />
      <HeroSection />
      <div id="portfolio">
        <PortfolioGrid />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
