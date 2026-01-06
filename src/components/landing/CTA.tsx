import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center animate-fade-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-foreground rounded-full px-4 py-2 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium">Ưu đãi đặc biệt – Dùng thử MIỄN PHÍ 14 ngày</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Sẵn sàng nâng cấp cách{" "}
            <span className="text-primary">quản lý bán hàng?</span>
          </h2>
          <p className="text-primary-foreground/70 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Tham gia cùng hơn 5,000 chủ kinh doanh đã tin tưởng FABiBox. 
            Bắt đầu ngay hôm nay, hoàn toàn miễn phí!
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button variant="cta" size="xl" className="group">
              Dùng thử miễn phí
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="heroOutline" size="xl" className="group">
              <Phone size={20} />
              Liên hệ tư vấn
            </Button>
          </div>

          {/* Contact info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-foreground/60">
            <a 
              href="tel:1900000000" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone size={18} />
              <span>Hotline: 1900 0000 00</span>
            </a>
            <a 
              href="#" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <MessageCircle size={18} />
              <span>Chat với tư vấn viên</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
