import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Users } from 'lucide-react';

const Hero = () => {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; delay: number; size: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 20,
      size: Math.random() * 10 + 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 animated-gradient" />

      {/* Particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/60 via-dark-900/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="animate-fade-in">
          {/* Icons */}
          <div className="flex justify-center items-center gap-6 mb-8">
            <BarChart3 className="w-12 h-12 text-neon-cyan animate-float" style={{ animationDelay: '0s' }} />
            <TrendingUp className="w-12 h-12 text-neon-purple animate-float" style={{ animationDelay: '1s' }} />
            <Users className="w-12 h-12 text-neon-pink animate-float" style={{ animationDelay: '2s' }} />
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl md:text-7xl font-bold gradient-text mb-6">
            李卓婷
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 mb-4 font-light">
            商务数据分析与应用专业
          </p>

          {/* School Info */}
          <p className="text-lg md:text-xl text-neon-cyan mb-8">
            广东科学技术职业学院 · 商学院
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-12 leading-relaxed">
            热爱数据分析，善于从数据中发现价值和规律。
            专注于商务数据分析、消费者行为分析与市场数据分析等领域的学习与实践。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="#about"
              className="px-8 py-3 bg-gradient-to-r from-neon-cyan to-tech-500 hover:from-neon-cyan hover:to-tech-400 text-dark-900 font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-neon-cyan/30"
            >
              了解更多
            </a>
            <a
              href="#courses"
              className="px-8 py-3 bg-dark-800/80 hover:bg-dark-700/80 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 border border-neon-cyan/30 hover:border-neon-cyan/60"
            >
              查看课程
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-neon-cyan/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-neon-cyan/70 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;