import { PieChart, ArrowLeft, BookOpen, BarChart2, LineChart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const DataVisualization = () => {
  const chapters = [
    {
      num: '01',
      title: '数据可视化基础',
      icon: Eye,
      theory: '数据可视化是将数据以图形方式呈现，帮助人们更直观地理解数据、发现规律和传递信息。好的可视化让数据"会说话"。',
      principles: [
        { name: '简洁性', desc: '去除冗余元素，突出核心信息' },
        { name: '准确性', desc: '准确反映数据，不误导读者' },
        { name: '有效性', desc: '选择最合适的图表类型展示数据' },
        { name: '美观性', desc: '视觉设计吸引读者注意' },
      ],
    },
    {
      num: '02',
      title: '常用图表类型',
      icon: BarChart2,
      theory: '不同类型的数据需要不同的图表来展示。正确选择图表类型是有效数据可视化的关键。',
      chartTypes: [
        { name: '柱状图', desc: '比较不同类别的数值大小',适用: '类别对比' },
        { name: '折线图', desc: '展示数据随时间变化的趋势',适用: '时间序列' },
        { name: '饼图', desc: '展示各部分占总体的比例',适用: '构成分析' },
        { name: '散点图', desc: '展示两个变量之间的关系',适用: '相关性分析' },
        { name: '热力图', desc: '用颜色深浅表示数值大小',适用: '分布展示' },
        { name: '漏斗图', desc: '展示转化过程的每一步',适用: '转化分析' },
      ],
    },
    {
      num: '03',
      title: 'Python可视化工具',
      icon: LineChart,
      theory: 'Python提供了丰富的数据可视化库，包括Matplotlib、Seaborn、Plotly等，可满足各种可视化需求。',
      tools: [
        { name: 'Matplotlib', desc: 'Python最基础的绑图库，功能强大但语法较复杂' },
        { name: 'Seaborn', desc: '基于Matplotlib，简化了统计图表的创建' },
        { name: 'Plotly', desc: '交互式图表库，支持悬停提示和缩放' },
        { name: 'Pyecharts', desc: '百度开源的交互式图表库，适合中文场景' },
      ],
    },
    {
      num: '04',
      title: '商业报表设计',
      icon: PieChart,
      theory: '商业报表需要将复杂数据转化为易理解的业务洞察，帮助管理层快速做出决策。',
      tips: [
        { name: '明确受众', desc: '根据读者的专业程度调整技术深度' },
        { name: '聚焦关键指标', desc: '突出最重要的业务指标' },
        { name: '讲好数据故事', desc: '用数据叙事的方式呈现分析结论' },
        { name: '保持一致性', desc: '统一图表风格和配色方案' },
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
      <div className="bg-gradient-to-r from-orange-500 to-orange-700 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <PieChart className="w-10 h-10" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              数据可视化
            </h1>
          </div>
          <p className="text-orange-100 text-lg">
            学习使用专业工具进行数据可视化呈现，让数据故事更加生动直观
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {chapters.map((chapter, index) => (
          <div key={chapter.num} className="mb-12 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden">
              {/* Chapter Header */}
              <div className="bg-gradient-to-r from-orange-600 to-orange-800 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <chapter.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-orange-200 text-sm">第{chapter.num}章</span>
                    <h2 className="text-white text-xl font-bold">{chapter.title}</h2>
                  </div>
                </div>
              </div>

              {/* Theory */}
              <div className="p-6 border-b border-navy-100">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-orange-600" />
                  <h3 className="font-semibold text-navy-900">理论讲解</h3>
                </div>
                <p className="text-navy-700 leading-relaxed">{chapter.theory}</p>
              </div>

              {/* Content Grid */}
              <div className="p-6 bg-gradient-to-b from-orange-50 to-white">
                <h3 className="font-semibold text-navy-900 mb-4">详细内容</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(chapter.principles || chapter.chartTypes || chapter.tools || chapter.tips || []).map((item: any, idx: number) => (
                    <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-orange-100 hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-orange-800 mb-2">{item.name}</h4>
                      <p className="text-navy-600 text-sm">{item.desc}</p>
                      {item.适用 && <span className="text-xs text-orange-600 mt-2 block">适用场景：{item.适用}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-700 text-white rounded-2xl p-8 text-center">
          <h3 className="font-serif text-2xl font-bold mb-4">学习总结</h3>
          <p className="text-orange-100 max-w-2xl mx-auto">
            通过本课程的学习，你将掌握数据可视化的基本原则，学会根据数据特点选择合适的图表类型，
            熟练使用Python可视化工具创建专业图表，并能够设计有说服力的商业报表。
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataVisualization;