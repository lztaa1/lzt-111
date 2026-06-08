import { GraduationCap, MapPin, Mail, Phone, Calendar } from 'lucide-react';

const About = () => {
  const personalInfo = {
    name: '李卓婷',
    school: '广东科学技术职业学院',
    college: '商学院',
    major: '商务数据分析与应用',
    description: '作为一名商务数据分析与应用专业的学生，我致力于掌握数据分析的核心技能，包括数据收集、处理、分析与可视化。我善于从海量数据中提取有价值的信息，为商业决策提供数据支持。在学习过程中，我不断探索消费者行为模式和市场趋势，将理论与实践相结合，培养数据驱动的思维方式。',
  };

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-serif text-4xl md:text-5xl font-bold gradient-text mb-4">
            关于我
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Card */}
          <div className="animate-slide-up">
            <div className="tech-card rounded-2xl p-8">
              {/* Avatar Placeholder */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-neon-cyan to-cyber-500 flex items-center justify-center shadow-lg neon-glow">
                <span className="text-4xl font-serif text-dark-900 font-bold">李</span>
              </div>

              {/* Name */}
              <h3 className="font-serif text-2xl font-bold text-white text-center mb-4">
                {personalInfo.name}
              </h3>

              {/* Info Items */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-dark-200">
                  <GraduationCap className="w-5 h-5 text-neon-cyan" />
                  <span>{personalInfo.school}</span>
                </div>
                <div className="flex items-center gap-3 text-dark-200">
                  <MapPin className="w-5 h-5 text-neon-cyan" />
                  <span>{personalInfo.college}</span>
                </div>
                <div className="flex items-center gap-3 text-dark-200">
                  <Calendar className="w-5 h-5 text-neon-cyan" />
                  <span>{personalInfo.major}</span>
                </div>
              </div>

              {/* Contact Buttons */}
              <div className="flex justify-center gap-4 mt-6">
                <button className="flex items-center gap-2 px-4 py-2 bg-dark-800 hover:bg-dark-700 rounded-lg transition-colors text-white border border-neon-cyan/30">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">联系我</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-dark-800 hover:bg-dark-700 rounded-lg transition-colors text-white border border-neon-cyan/30">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">电话</span>
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="tech-card rounded-2xl p-8">
              <h4 className="font-serif text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-r from-neon-cyan to-cyber-500 rounded-lg flex items-center justify-center text-dark-900 text-sm font-bold">
                  简
                </span>
                个人简介
              </h4>
              <p className="text-dark-200 leading-relaxed mb-6">
                {personalInfo.description}
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-dark-800/50 rounded-lg p-4 border border-neon-cyan/20">
                  <div className="text-3xl font-bold text-neon-cyan mb-1">3+</div>
                  <div className="text-sm text-dark-300">专业课程</div>
                </div>
                <div className="bg-dark-800/50 rounded-lg p-4 border border-neon-cyan/20">
                  <div className="text-3xl font-bold text-neon-purple mb-1">数据</div>
                  <div className="text-sm text-dark-300">驱动思维</div>
                </div>
                <div className="bg-dark-800/50 rounded-lg p-4 border border-neon-cyan/20">
                  <div className="text-3xl font-bold text-neon-pink mb-1">分析</div>
                  <div className="text-sm text-dark-300">核心能力</div>
                </div>
                <div className="bg-dark-800/50 rounded-lg p-4 border border-neon-cyan/20">
                  <div className="text-3xl font-bold text-tech-400 mb-1">实践</div>
                  <div className="text-sm text-dark-300">应用导向</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;