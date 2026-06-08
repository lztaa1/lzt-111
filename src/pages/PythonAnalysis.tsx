import { Code, ArrowLeft, BookOpen, Database, FileSpreadsheet, GitBranch } from 'lucide-react';
import { Link } from 'react-router-dom';

const PythonAnalysis = () => {
  const chapters = [
    {
      num: '01',
      title: 'Python数据分析环境搭建',
      icon: Code,
      theory: 'Python是数据分析领域最流行的编程语言之一。本章介绍如何搭建完整的数据分析开发环境。',
      tools: [
        { name: 'Python 3.8+', desc: 'Python编程语言环境' },
        { name: 'Anaconda', desc: '包含Python和常用科学计算库的发行版' },
        { name: 'Jupyter Notebook', desc: '交互式编程环境，适合数据分析' },
        { name: 'VS Code', desc: '强大的代码编辑器，支持Python扩展' },
      ],
    },
    {
      num: '02',
      title: 'NumPy数值计算基础',
      icon: Database,
      theory: 'NumPy是Python数值计算的基础库，提供了高效的多维数组对象和丰富的数学函数。',
      topics: [
        { name: 'NumPy数组创建', desc: '创建和初始化数组的多种方法' },
        { name: '数组基本操作', desc: '索引、切片、变形、拼接等操作' },
        { name: '数学运算', desc: '基础数学函数和统计计算' },
        { name: '广播机制', desc: '不同形状数组的运算规则' },
      ],
    },
    {
      num: '03',
      title: 'Pandas数据处理',
      icon: FileSpreadsheet,
      theory: 'Pandas是Python数据分析的核心库，提供了高效的数据结构和数据处理功能。',
      topics: [
        { name: 'Series和DataFrame', desc: 'Pandas的核心数据结构' },
        { name: '数据读取与保存', desc: '读取CSV、Excel等文件格式' },
        { name: '数据选择与过滤', desc: '条件筛选和索引操作' },
        { name: '数据清洗', desc: '缺失值处理、重复值删除、数据类型转换' },
        { name: '数据聚合', desc: '分组统计和数据透视' },
      ],
    },
    {
      num: '04',
      title: '数据可视化',
      icon: GitBranch,
      theory: '使用Matplotlib和Seaborn进行数据可视化，发现数据中的规律和趋势。',
      topics: [
        { name: 'Matplotlib基础', desc: '创建各种类型的图表' },
        { name: 'Seaborn统计图', desc: '统计图表的简化绘制方法' },
        { name: '图表美化', desc: '自定义颜色、标签、标题等' },
        { name: '多子图布局', desc: '在一个图中展示多个子图' },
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
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <Code className="w-10 h-10" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              Python数据分析
            </h1>
          </div>
          <p className="text-blue-100 text-lg">
            学习使用Python进行数据处理、分析和建模，掌握pandas、numpy等数据分析库
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {chapters.map((chapter, index) => (
          <div key={chapter.num} className="mb-12 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden">
              {/* Chapter Header */}
              <div className="bg-gradient-to-r from-blue-700 to-blue-900 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <chapter.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-blue-200 text-sm">第{chapter.num}章</span>
                    <h2 className="text-white text-xl font-bold">{chapter.title}</h2>
                  </div>
                </div>
              </div>

              {/* Theory */}
              <div className="p-6 border-b border-navy-100">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-navy-900">理论讲解</h3>
                </div>
                <p className="text-navy-700 leading-relaxed">{chapter.theory}</p>
              </div>

              {/* Topics Grid */}
              <div className="p-6 bg-gradient-to-b from-blue-50 to-white">
                <h3 className="font-semibold text-navy-900 mb-4">学习内容</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(chapter.tools || chapter.topics || []).map((item: any, idx: number) => (
                    <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-blue-100 hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-blue-800 mb-2">{item.name}</h4>
                      <p className="text-navy-600 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white rounded-2xl p-8 text-center">
          <h3 className="font-serif text-2xl font-bold mb-4">学习总结</h3>
          <p className="text-blue-100 max-w-2xl mx-auto">
            通过本课程的学习，你将掌握Python数据分析的核心技能，能够使用NumPy进行数值计算，
            使用Pandas进行数据处理和分析，使用Matplotlib/Seaborn进行数据可视化，为进一步学习机器学习打下坚实基础。
          </p>
        </div>
      </div>
    </div>
  );
};

export default PythonAnalysis;