import { BarChart, Database, FileSpreadsheet, Brain, Presentation, Lightbulb } from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      category: '数据分析工具',
      items: [
        { name: 'Excel', level: 85, icon: FileSpreadsheet },
        { name: 'Python', level: 70, icon: Database },
        { name: 'SPSS', level: 75, icon: BarChart },
      ],
    },
    {
      category: '专业技能',
      items: [
        { name: '数据收集与处理', level: 80, icon: Database },
        { name: '统计分析', level: 75, icon: BarChart },
        { name: '数据可视化', level: 70, icon: Presentation },
      ],
    },
    {
      category: '软技能',
      items: [
        { name: '逻辑思维', level: 85, icon: Brain },
        { name: '问题解决', level: 80, icon: Lightbulb },
        { name: '团队协作', level: 75, icon: Presentation },
      ],
    },
  ];

  const getSkillColor = (level: number) => {
    if (level >= 80) return 'bg-gradient-to-r from-neon-cyan to-tech-500';
    if (level >= 70) return 'bg-gradient-to-r from-neon-purple to-cyber-500';
    if (level >= 60) return 'bg-gradient-to-r from-neon-pink to-rose-500';
    return 'bg-gradient-to-r from-tech-400 to-tech-500';
  };

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-serif text-4xl md:text-5xl font-bold gradient-text mb-4">
            技能展示
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full mb-6" />
          <p className="text-dark-300 max-w-2xl mx-auto">
            通过专业课程的学习和实践项目的锻炼，我掌握了多项数据分析相关技能，
            能够独立完成从数据收集到分析报告的全流程工作。
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((category, categoryIndex) => (
            <div
              key={category.category}
              className="animate-slide-up"
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <div className="tech-card rounded-xl p-6">
                {/* Category Header */}
                <h3 className="font-serif text-xl font-bold text-white mb-6 pb-4 border-b border-dark-700">
                  {category.category}
                </h3>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.items.map((skill) => (
                    <div key={skill.name} className="group">
                      {/* Skill Name and Icon */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <skill.icon className="w-4 h-4 text-neon-cyan" />
                          <span className="font-medium text-dark-200">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-sm text-neon-cyan font-semibold">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getSkillColor(skill.level)} rounded-full transition-all duration-500 group-hover:opacity-80`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-12 animate-fade-in">
          <div className="tech-card rounded-xl p-6">
            <h4 className="font-serif text-lg font-bold text-white mb-4">
              其他技能标签
            </h4>
            <div className="flex flex-wrap gap-3">
              {[
                '数据清洗',
                '报表制作',
                '市场调研',
                '问卷设计',
                'SPSS分析',
                'Excel建模',
                '数据挖掘',
                '商业洞察',
                '报告撰写',
                '图表设计',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-dark-800/80 text-dark-200 rounded-lg text-sm font-medium hover:bg-dark-700 hover:text-neon-cyan transition-all border border-neon-cyan/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;