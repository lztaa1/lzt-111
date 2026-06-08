import { ShoppingCart, ArrowLeft, BookOpen, Globe, CreditCard, Package, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const ECommerce = () => {
  const chapters = [
    {
      num: '01',
      title: '电子商务概述',
      icon: Globe,
      theory: '电子商务是指通过互联网等电子方式进行的商业活动，包括B2B、B2C、C2C等多种模式。',
      concepts: [
        { name: 'B2B电商', desc: '企业对企业，如阿里巴巴、慧聪网' },
        { name: 'B2C电商', desc: '企业对消费者，如天猫、京东' },
        { name: 'C2C电商', desc: '消费者对消费者，如淘宝闲鱼' },
        { name: 'O2O模式', desc: '线上到线下，如美团、滴滴' },
      ],
    },
    {
      num: '02',
      title: '电商平台运营',
      icon: ShoppingCart,
      theory: '电商平台运营包括店铺装修、商品管理、流量运营、用户运营等多个方面。',
      topics: [
        { name: '店铺装修', desc: '店铺视觉设计和页面布局' },
        { name: '商品上架', desc: '商品标题、详情页、主图优化' },
        { name: '流量获取', desc: '自然搜索、付费推广、活动报名' },
        { name: '转化提升', desc: '详情页优化、促销策略、客服技巧' },
      ],
    },
    {
      num: '03',
      title: '电商数据分析',
      icon: TrendingUp,
      theory: '电商数据分析帮助商家了解店铺运营状况，优化营销策略，提升经营效率。',
      metrics: [
        { name: '流量指标', desc: '访客数、浏览量、跳失率、人均浏览量' },
        { name: '转化指标', desc: '下单转化率、支付转化率' },
        { name: '客单价', desc: '平均每单金额、客单价分析' },
        { name: '复购率', desc: '重复购买率、客户留存分析' },
        { name: 'GMV', desc: '成交总额，关键业务指标' },
      ],
    },
    {
      num: '04',
      title: '电商支付与物流',
      icon: Package,
      theory: '支付和物流是电商交易闭环的重要组成部分，影响用户体验和运营效率。',
      topics: [
        { name: '支付方式', desc: '支付宝、微信支付、银行卡等' },
        { name: '支付安全', desc: '交易安全、风险控制' },
        { name: '仓储管理', desc: '库存管理、入库出库流程' },
        { name: '物流配送', desc: '快递选择、物流跟踪、签收确认' },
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
      <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <ShoppingCart className="w-10 h-10" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              电子商务基础
            </h1>
          </div>
          <p className="text-teal-100 text-lg">
            掌握电子商务的基本概念、运营模式和数据分析在电商中的应用
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {chapters.map((chapter, index) => (
          <div key={chapter.num} className="mb-12 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden">
              {/* Chapter Header */}
              <div className="bg-gradient-to-r from-teal-700 to-teal-900 px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <chapter.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-teal-200 text-sm">第{chapter.num}章</span>
                    <h2 className="text-white text-xl font-bold">{chapter.title}</h2>
                  </div>
                </div>
              </div>

              {/* Theory */}
              <div className="p-6 border-b border-navy-100">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5 text-teal-600" />
                  <h3 className="font-semibold text-navy-900">理论讲解</h3>
                </div>
                <p className="text-navy-700 leading-relaxed">{chapter.theory}</p>
              </div>

              {/* Topics Grid */}
              <div className="p-6 bg-gradient-to-b from-teal-50 to-white">
                <h3 className="font-semibold text-navy-900 mb-4">详细内容</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {(chapter.concepts || chapter.topics || chapter.metrics || []).map((item: any, idx: number) => (
                    <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
                      <h4 className="font-bold text-teal-800 mb-2">{item.name}</h4>
                      <p className="text-navy-600 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Summary */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white rounded-2xl p-8 text-center">
          <h3 className="font-serif text-2xl font-bold mb-4">学习总结</h3>
          <p className="text-teal-100 max-w-2xl mx-auto">
            通过本课程的学习，你将全面了解电子商务的基本概念和运营模式，
            掌握电商数据分析的核心指标和方法，了解支付和物流环节，
            为从事电商行业或创业打下坚实基础。
          </p>
        </div>
      </div>
    </div>
  );
};

export default ECommerce;