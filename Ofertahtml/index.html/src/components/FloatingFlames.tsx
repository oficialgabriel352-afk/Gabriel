import React from 'react';

const FloatingFlames: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Multiple flame particles with different animations */}
      
      <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-fire-orange rounded-full opacity-60 animate-float-flames"
           style={{ animationDelay: '1s', animationDuration: '4s' }}>
        <div className="w-full h-full bg-gradient-to-t from-fire-orange to-flame-yellow rounded-full animate-flicker"></div>
      </div>
      
      <div className="absolute bottom-1/3 left-1/3 w-10 h-10 bg-flame-yellow rounded-full opacity-50 animate-float-flames"
           style={{ animationDelay: '2s', animationDuration: '3.5s' }}>
        <div className="w-full h-full bg-gradient-to-t from-flame-yellow to-fire-orange rounded-full animate-flicker"></div>
      </div>
      
      <div className="absolute top-1/2 right-1/3 w-7 h-7 bg-flame-red rounded-full opacity-65 animate-float-flames"
           style={{ animationDelay: '0.5s', animationDuration: '3.8s' }}>
        <div className="w-full h-full bg-gradient-to-t from-flame-red to-fire-orange rounded-full animate-flicker"></div>
      </div>
      
      <div className="absolute bottom-1/4 right-1/5 w-5 h-5 bg-fire-orange rounded-full opacity-55 animate-float-flames"
           style={{ animationDelay: '1.5s', animationDuration: '4.2s' }}>
        <div className="w-full h-full bg-gradient-to-t from-fire-orange to-flame-red rounded-full animate-flicker"></div>
      </div>
      
      <div className="absolute top-2/3 left-1/5 w-9 h-9 bg-flame-yellow rounded-full opacity-45 animate-float-flames"
           style={{ animationDelay: '2.5s', animationDuration: '3.2s' }}>
        <div className="w-full h-full bg-gradient-to-t from-flame-yellow to-flame-red rounded-full animate-flicker"></div>
      </div>
    </div>
  );
};

export default FloatingFlames;