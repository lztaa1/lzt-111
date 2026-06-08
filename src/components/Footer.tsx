import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-neon-cyan/20 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-4">李卓婷</h3>
            <p className="text-dark-300 leading-relaxed">
              广东科学技术职业学院商学院商务数据分析与应用专业学生。
              热爱数据分析，致力于用数据驱动商业决策。
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-4">联系方式</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-dark-300">
                <Mail className="w-5 h-5 text-neon-cyan" />
                <span>1910492869@qq.com</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <Phone className="w-5 h-5 text-neon-cyan" />
                <span>联系电话</span>
              </div>
              <div className="flex items-center gap-3 text-dark-300">
                <MapPin className="w-5 h-5 text-neon-cyan" />
                <span>广东珠海</span>
              </div>
            </div>
          </div>

          {/* School */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-4">学校信息</h3>
            <p className="text-dark-300 leading-relaxed">
              广东科学技术职业学院
            </p>
            <p className="text-dark-300 leading-relaxed">
              商学院
            </p>
            <p className="text-dark-300 leading-relaxed">
              商务数据分析与应用专业
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-dark-400 text-sm">
              © 2024 李卓婷个人网页. 保留所有权利.
            </p>

            {/* Made with love */}
            <div className="flex items-center gap-2 text-dark-400 text-sm">
              <span>用心制作</span>
              <Heart className="w-4 h-4 text-neon-pink" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;