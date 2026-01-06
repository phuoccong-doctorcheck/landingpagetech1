import { 
  ShoppingCart, 
  BarChart3, 
  Users, 
  Globe, 
  Bell, 
  Shield 
} from "lucide-react";

const features = [
  {
    icon: ShoppingCart,
    title: "Quản lý đơn hàng",
    description: "Tạo, sửa, theo dõi đơn hàng real-time. Hỗ trợ thanh toán đa phương thức."
  },
  {
    icon: BarChart3,
    title: "Báo cáo doanh thu",
    description: "Dashboard trực quan, báo cáo theo ngày/tuần/tháng, export dễ dàng."
  },
  {
    icon: Users,
    title: "Quản lý nhân viên",
    description: "Phân quyền chi tiết, theo dõi hiệu suất, chấm công tự động."
  },
  {
    icon: Globe,
    title: "Bán hàng mọi nơi",
    description: "Hoạt động trên mọi thiết bị, online/offline đều mượt mà."
  },
  {
    icon: Bell,
    title: "Thông báo thông minh",
    description: "Cảnh báo tồn kho, nhắc nhở quan trọng, không bỏ lỡ cơ hội."
  },
  {
    icon: Shield,
    title: "Bảo mật cao",
    description: "Dữ liệu mã hóa, backup tự động, đảm bảo an toàn tuyệt đối."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Tính năng nổi bật
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Mọi thứ bạn cần để{" "}
            <span className="text-gradient-primary">quản lý hiệu quả</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            FABiBox tích hợp đầy đủ tính năng giúp bạn vận hành cửa hàng chuyên nghiệp hơn.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card border border-border/50 rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <feature.icon className="text-primary-foreground" size={28} />
              </div>
              <h3 className="font-bold text-foreground text-xl mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
