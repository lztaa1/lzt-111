import { BarChart3, Users, TrendingUp, PieChart, ShoppingCart, Code } from 'lucide-react';
import { Link } from 'react-router-dom';

const Courses = () => {
  const courses = [
    {
      name: '商务数据分析',
      description: '涵盖10大核心项目：数据预处理、相关性分析、关联规则挖掘、KMeans聚类、RFM分层、线性回归、随机森林、时间序列、异常检测及综合实战',
      icon: BarChart3,
      color: 'from-neon-cyan to-tech-500',
      tags: ['Python', '数据分析', '机器学习'],
      link: '/projects',
    },
    {
      name: '消费者行为分析',
      description: '深入理解消费者决策过程与行为模式，分析影响消费行为的各种因素',
      icon: Users,
      color: 'from-neon-purple to-cyber-500',
      tags: ['消费者心理', '决策模型', '行为预测'],
      link: '/consumer-behavior',
    },
    {
      name: '市场数据分析',
      description: '市场调研与数据分析实践应用，掌握市场趋势预测和竞争分析方法',
      icon: TrendingUp,
      color: 'from-neon-green to-teal-500',
      tags: ['市场调研', '趋势分析', '竞争情报'],
      link: '/market-analysis',
    },
    {
      name: '数据可视化',
      description: '学习使用专业工具进行数据可视化呈现，让数据故事更加生动直观',
      icon: PieChart,
      color: 'from-neon-pink to-rose-500',
      tags: ['图表设计', '可视化工具', '数据叙事'],
      link: '/data-visualization',
    },
    {
      name: 'Python数据分析',
      description: '学习使用Python进行数据处理、分析和建模，掌握pandas、numpy等数据分析库',
      icon: Code,
      color: 'from-tech-400 to-tech-600',
      tags: ['Python', 'Pandas', 'NumPy'],
      link: '/python-analysis',
    },
    {
      name: '电子商务基础',
      description: '掌握电子商务的基本概念、运营模式和数据分析在电商中的应用',
      icon: ShoppingCart,
      color: 'from-cyber-400 to-cyber-600',
      tags: ['电商运营', '平台规则', '数据分析'],
      link: '/e-commerce',
    },
  ];

  return (
    <section id="courses" className="py-20">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-serif text-4xl md:text-5xl font-bold gradient-text mb-4">
            课程学习
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full mb-6" />
          <p className="text-dark-300 max-w-2xl mx-auto">
            在广东科学技术职业学院商学院，我系统学习了商务数据分析与应用专业的核心课程，
            点击卡片可查看详细学习内容。
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div
              key={course.name}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Link
                to={course.link}
                className="block tech-card rounded-xl p-6 h-full"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center mb-4 shadow-lg`}
                >
                  <course.icon className="w-7 h-7 text-white" />
                </div>

                {/* Course Name */}
                <h3 className="font-serif text-xl font-bold text-white mb-3">
                  {course.name}
                </h3>

                {/* Description */}
                <p className="text-dark-300 text-sm leading-relaxed mb-4">
                  {course.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-dark-800/80 text-dark-200 text-xs rounded-full border border-neon-cyan/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Click hint */}
                <div className="mt-4 pt-4 border-t border-dark-700">
                  <span className="text-neon-cyan text-sm font-medium flex items-center gap-1">
                    点击查看详情 →
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-dark-800/80 rounded-full border border-neon-cyan/30">
            <span className="text-dark-200 font-medium">持续学习中...</span>
            <span className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Courses;