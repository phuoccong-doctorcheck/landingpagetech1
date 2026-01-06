import { Clock, TrendingUp, DollarSign, Smile } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Tiết kiệm 3+ giờ/ngày",
    description: "Tự động hóa các công việc lặp đi lặp lại, tập trung vào phát triển kinh doanh.",
    highlight: "3+ giờ"
  },
  {
    icon: TrendingUp,
    title: "Giảm 90% sai sót",
    description: "Loại bỏ lỗi ghi chép thủ công, đảm bảo dữ liệu chính xác từng đơn hàng.",
    highlight: "90%"
  },
  {
    icon: DollarSign,
    title: "Tăng 25% doanh thu",
    description: "Ra quyết định dựa trên dữ liệu, tối ưu menu và chiến lược bán hàng.",
    highlight: "25%"
  },
  {
    icon: Smile,
    title: "Khách hàng hài lòng hơn",
    description: "Phục vụ nhanh, chính xác, chuyên nghiệp – tăng trải nghiệm khách hàng.",
    highlight: "100%"
  }
];

const Benefits = () => {
  return (
    <section id="benefits" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Lợi ích
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Kết quả thực tế từ{" "}
            <span className="text-gradient-primary">5,000+ cửa hàng</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Những con số ấn tượng mà chủ kinh doanh đạt được khi sử dụng FABiBox.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group text-center bg-card border border-border/50 rounded-2xl p-6 lg:p-8 shadow-soft hover:shadow-card transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-gradient-primary group-hover:scale-110 transition-all">
                <benefit.icon className="text-primary group-hover:text-primary-foreground" size={32} />
              </div>
              <div className="text-4xl font-extrabold text-gradient-primary mb-2">
                {benefit.highlight}
              </div>
              <h3 className="font-bold text-foreground text-lg mb-3">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
