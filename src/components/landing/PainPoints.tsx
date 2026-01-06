import { AlertTriangle, Clock, FileWarning, TrendingDown } from "lucide-react";

const painPoints = [
  {
    icon: FileWarning,
    title: "Ghi chép thủ công, dễ sai sót",
    description: "Sổ sách giấy tờ lộn xộn, khó kiểm soát đơn hàng và tồn kho chính xác."
  },
  {
    icon: Clock,
    title: "Mất thời gian tổng hợp",
    description: "Cuối ngày phải tính toán thủ công, tốn hàng giờ để có báo cáo doanh thu."
  },
  {
    icon: TrendingDown,
    title: "Khó theo dõi hiệu quả kinh doanh",
    description: "Không biết sản phẩm nào bán chạy, giờ cao điểm, hay nhân viên nào làm tốt."
  },
  {
    icon: AlertTriangle,
    title: "Thất thoát & gian lận",
    description: "Không có hệ thống kiểm soát chặt, dễ xảy ra thất thoát không đáng có."
  }
];

const PainPoints = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Vấn đề thường gặp
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quản lý bán hàng thủ công đang{" "}
            <span className="text-gradient-primary">khiến bạn mất tiền</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Những khó khăn mà hầu hết chủ quán, shop nhỏ đều gặp phải mỗi ngày.
          </p>
        </div>

        {/* Pain points grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="group bg-card border border-border/50 rounded-2xl p-6 shadow-soft hover:shadow-card transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <point.icon className="text-destructive" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
