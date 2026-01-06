import { CheckCircle2, Smartphone, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const solutionPoints = [
  "Ghi nhận đơn hàng tức thì, chính xác 100%",
  "Báo cáo doanh thu realtime, không cần tính toán",
  "Quản lý nhân viên, phân quyền rõ ràng",
  "Hoạt động trên mọi smartphone, không cần máy POS đắt tiền",
  "Dữ liệu lưu trữ đám mây, an toàn tuyệt đối"
];

const Solution = () => {
  return (
    <section id="solution" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Visual */}
          <div className="relative order-2 lg:order-1 animate-slide-in-left">
            <div className="relative">
              {/* Background shapes */}
              <div className="absolute inset-0 bg-gradient-primary rounded-3xl opacity-10 blur-2xl" />
              
              {/* Main card */}
              <div className="relative bg-gradient-dark rounded-3xl p-8 md:p-12 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/20 mb-6">
                  <Smartphone className="text-primary" size={40} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                  FABiBox Mobile
                </h3>
                <p className="text-primary-foreground/70 text-lg mb-6">
                  Ứng dụng quản lý bán hàng all-in-one dành cho chủ kinh doanh F&B & Retail
                </p>
                
                {/* Feature badges */}
                <div className="flex flex-wrap gap-3 justify-center">
                  <span className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground rounded-full px-4 py-2 text-sm">
                    <Zap size={16} /> Nhanh chóng
                  </span>
                  <span className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground rounded-full px-4 py-2 text-sm">
                    <Smartphone size={16} /> Dễ sử dụng
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2 animate-slide-in-right">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              Giải pháp
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              FABiBox – Giải pháp{" "}
              <span className="text-gradient-primary">quản lý bán hàng thông minh</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Chỉ cần một chiếc smartphone, bạn đã có thể quản lý toàn bộ hoạt động kinh doanh 
              một cách chuyên nghiệp như các chuỗi lớn.
            </p>

            {/* Solution checklist */}
            <ul className="space-y-4 mb-8">
              {solutionPoints.map((point, index) => (
                <li 
                  key={index} 
                  className="flex items-start gap-3 animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CheckCircle2 className="text-primary flex-shrink-0 mt-0.5" size={22} />
                  <span className="text-foreground">{point}</span>
                </li>
              ))}
            </ul>

            <Button variant="hero" size="lg">
              Khám phá tính năng
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
