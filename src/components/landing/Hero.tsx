import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Star } from "lucide-react";
import mockupImage from "@/assets/fabibox-mockup.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-80px)] py-12">
          {/* Left content */}
          <div className="flex flex-col gap-8 animate-fade-up">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-card shadow-soft rounded-full px-4 py-2 w-fit">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                Được tin dùng bởi <span className="font-semibold text-foreground">5,000+</span> cửa hàng
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight">
                Quản lý bán hàng{" "}
                <span className="text-gradient-primary">thông minh</span>
                <br />
                ngay trên điện thoại
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                FABiBox giúp chủ quán café, nhà hàng, shop bán lẻ quản lý đơn hàng, 
                doanh thu, nhân viên – mọi lúc, mọi nơi chỉ với một chiếc smartphone.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" className="group">
                Dùng thử miễn phí
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="xl" className="group">
                <Play size={20} className="text-primary" />
                Xem demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">5,000+</span>
                <span className="text-sm text-muted-foreground">Cửa hàng</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">10M+</span>
                <span className="text-sm text-muted-foreground">Đơn hàng/tháng</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-foreground">99.9%</span>
                <span className="text-sm text-muted-foreground">Uptime</span>
              </div>
            </div>
          </div>

          {/* Right - App mockup */}
          <div className="relative flex justify-center lg:justify-end animate-fade-up animation-delay-200">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-75" />
              
              {/* Phone mockup */}
              <div className="relative animate-float">
                <img
                  src={mockupImage}
                  alt="FABiBox App Interface"
                  className="w-[280px] md:w-[340px] lg:w-[400px] h-auto drop-shadow-2xl"
                />
              </div>

              {/* Floating cards */}
              <div className="absolute -left-8 top-1/4 bg-card shadow-card rounded-xl p-4 animate-fade-up animation-delay-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <span className="text-green-600 font-bold">+</span>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Doanh thu hôm nay</p>
                    <p className="font-bold text-foreground">12,500,000₫</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/3 bg-card shadow-card rounded-xl p-4 animate-fade-up animation-delay-400">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold">45</span>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Đơn hàng mới</p>
                    <p className="font-bold text-foreground">Tăng 15%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
