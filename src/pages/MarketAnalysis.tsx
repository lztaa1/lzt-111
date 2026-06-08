import { TrendingUp, ArrowLeft, BookOpen, BarChart2, PieChart, Target, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const MarketAnalysis = () => {
  const chapters = [
    {
      num: '01',
      title: '市场调研基础',
      icon: BarChart2,
      theory: '市场调研是收集、分析和报告与特定市场相关数据的过程。它为企业决策提供依据，帮助企业了解市场机会和竞争环境。',
      methods: [
        { name: '问卷调查', desc: '通过结构化问卷收集大量数据，适合定量分析' },
        { name: '深度访谈', desc: '一对一深入交流，获取深入洞察' },
        { name: '焦点小组', desc: '组织目标群体讨论，激发集体智慧' },
        { name: '观察法', desc: '在自然环境下观察消费者行为' },
      ],
    },
    {
      num: '02',
      title: '市场数据分析方法',
      icon: PieChart,
      theory: '市场数据分析运用统计学方法，从海量数据中提取有价值的信息，支撑业务决策。',
      techniques: [
        { name: '描述性分析', desc: '用均值、方差、分布等描述数据特征' },
        { name: '趋势分析', desc: '分析市场变化趋势，预测未来走向' },
        { name: '对比分析', desc: '与竞争对手、行业基准进行对比' },
        { name: '细分市场分析', desc: '识别不同细分市场的特点和机会' },
      ],
    },
    {
      num: '03',
      title: '竞争情报分析',
      icon: Target,
      theory: '竞争情报分析帮助企业了解竞争对手的战略、优势和劣势，制定有效的竞争策略。',
      tools: [
        { name: 'SWOT分析', desc: '评估企业优势、劣势、机会和威胁' },
        { name: '波特五力模型', desc: '分析行业竞争结构和吸引力' },
        { name: '竞争对手画像', desc: '构建竞争对手的完整信息档案' },
        { name: '竞争定位图', desc: '可视化竞争对手在市场上的位置' },
      ],
    },
    {
      num: '04',
      title: '市场趋势预测',
      icon: TrendingUp,
      theory: '市场趋势预测基于历史数据和市场规律，对未来市场发展方向进行预判。',
      approaches: [
        { name: '时间序列预测', desc: '基于历史数据的趋势延伸' },
        { name: '情景规划', desc: '构建多种可能的未来情景' },
        { name: '专家判断法', desc: '综合行业专家的专业意见' },
        { name: '机器学习预测', desc: '使用AI算法进行高精度预测' },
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
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <TrendingUp className="w-10 h-10" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              市场数据分析
            </h1>
          </div>
          <p className="text-green-100 text-lg">
            掌握市场调研与数据分析实践应用，进行市场趋势预测和竞争分析方法
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {chapters.map((chapter, index) => (
          <div key={chapter.num} className="mb-12 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden">
              {/* Chapter Header */}
              <div className="bg-gradient-to-r from-green-700 to-green-900 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <chapter.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-green-200 text-sm">第{chapter.num}章</span>
                    <h2 className="text-white text-xl font-bold">{chapter.title}</h2>
                  </div>
                </div>
              </div>

              {/* Theory */}
              <div className="p-6 border-b border-navy-100">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-green-600" />
                  <h3 className="font-semibold text-navy-900">理论讲解</h3>
                </div>
                <p className="text-navy-700 leading-relaxed">{chapter.theory}</p>
              </div>

              {/* Methods Grid - 根据章节使用不同的属性名 */}
              <div className="p-6 bg-gradient-to-b from-green-50 to-white">
                <h3 className="font-semibold text-navy-900 mb-4">分析方法与工具</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(chapter.methods || chapter.techniques || chapter.tools || chapter.approaches || []).map((item: any, idx: number) => (
                    <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-green-100 hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-green-800 mb-2">{item.name}</h4>
                      <p className="text-navy-600 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-2xl p-8 text-center">
          <h3 className="font-serif text-2xl font-bold mb-4">学习总结</h3>
          <p className="text-green-100 max-w-2xl mx-auto">
            通过本课程的学习，你将掌握市场调研的多种方法，学会运用统计分析工具处理市场数据，
            能够进行竞争情报分析和市场趋势预测，为企业制定市场营销策略提供数据支持。
          </p>
        </div>
      </div>
    </div>
  );
};

export default MarketAnalysis;