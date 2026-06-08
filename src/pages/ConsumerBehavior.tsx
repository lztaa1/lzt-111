import { Users, ArrowLeft, BookOpen, Brain, Target, TrendingUp, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const ConsumerBehavior = () => {
  const chapters = [
    {
      num: '01',
      title: '消费者心理学基础',
      icon: Brain,
      theory: '消费者心理学研究消费者的认知、情感、动机和行为之间的关系。了解消费者的心理需求是制定营销策略的基础。',
      concepts: [
        { name: '需求层次理论', desc: '马斯洛需求层次理论将人类需求分为生理、安全、社交、尊重和自我实现五个层次' },
        { name: '认知过程', desc: '包括感知、注意、记忆、思考等心理活动，影响消费者对产品和品牌的认知' },
        { name: '动机理论', desc: '消费者的购买行为由内在需求和外在刺激共同驱动' },
      ],
    },
    {
      num: '02',
      title: '消费者决策过程',
      icon: Target,
      theory: '消费者购买决策是一个复杂的过程，包括问题认知、信息搜索、方案评估、购买决策和购后行为五个阶段。',
      concepts: [
        { name: '问题认知', desc: '消费者意识到理想状态与现实状态的差距，产生购买需求' },
        { name: '信息搜索', desc: '消费者主动收集产品信息，包括内部记忆和外部来源' },
        { name: '方案评估', desc: '消费者根据多种因素对可选方案进行比较和权衡' },
      ],
    },
    {
      num: '03',
      title: '影响消费者行为的因素',
      icon: TrendingUp,
      theory: '消费者行为受文化、社会、个人和心理因素的综合影响。理解这些因素有助于精准营销。',
      concepts: [
        { name: '文化因素', desc: '文化、亚文化和社会阶层对消费观念和购买行为的深远影响' },
        { name: '社会因素', desc: '家庭、参考群体、社会角色和地位对消费决策的影响' },
        { name: '个人因素', desc: '年龄、职业、生活方式、个性等个人特征的影响' },
      ],
    },
    {
      num: '04',
      title: '消费者购买动机分析',
      icon: Eye,
      theory: '购买动机是推动消费者进行购买活动的内部动力。分析购买动机有助于理解消费者真实需求。',
      concepts: [
        { name: '功能性动机', desc: '追求产品的实际功能和使用价值' },
        { name: '情感性动机', desc: '追求产品带来的情感体验和心理满足' },
        { name: '社会性动机', desc: '追求产品的社会象征意义和社会认同' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-navy-700 hover:text-navy-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回首页</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <Users className="w-10 h-10" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              消费者行为分析
            </h1>
          </div>
          <p className="text-purple-100 text-lg">
            深入理解消费者决策过程与行为模式，分析影响消费行为的各种因素
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {chapters.map((chapter, index) => (
          <div key={chapter.num} className="mb-12 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden">
              {/* Chapter Header */}
              <div className="bg-gradient-to-r from-purple-700 to-purple-900 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <chapter.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-purple-200 text-sm">第{chapter.num}章</span>
                    <h2 className="text-white text-xl font-bold">{chapter.title}</h2>
                  </div>
                </div>
              </div>

              {/* Theory */}
              <div className="p-6 border-b border-navy-100">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  <h3 className="font-semibold text-navy-900">理论讲解</h3>
                </div>
                <p className="text-navy-700 leading-relaxed">{chapter.theory}</p>
              </div>

              {/* Concepts */}
              <div className="p-6 bg-gradient-to-b from-purple-50 to-white">
                <h3 className="font-semibold text-navy-900 mb-4">核心概念</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {chapter.concepts.map((concept, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-purple-100 hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-purple-800 mb-2">{concept.name}</h4>
                      <p className="text-navy-600 text-sm">{concept.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-2xl p-8 text-center">
          <h3 className="font-serif text-2xl font-bold mb-4">学习总结</h3>
          <p className="text-purple-100 max-w-2xl mx-auto">
            通过本课程的学习，你将掌握消费者心理学的基本理论，理解消费者决策过程的各个阶段，
            学会分析影响消费者行为的多因素模型，为精准营销和品牌策略提供理论支持。
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConsumerBehavior;