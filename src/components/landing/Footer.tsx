import { Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: "Tính năng", href: "#features" },
      { label: "Bảng giá", href: "#" },
      { label: "Cập nhật", href: "#" },
      { label: "Roadmap", href: "#" }
    ],
    support: [
      { label: "Hướng dẫn sử dụng", href: "#" },
      { label: "FAQ", href: "#" },
      { label: "Liên hệ hỗ trợ", href: "#" },
      { label: "Cộng đồng", href: "#" }
    ],
    company: [
      { label: "Về chúng tôi", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Tuyển dụng", href: "#" },
      { label: "Đối tác", href: "#" }
    ]
  };

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        {/* Main footer */}
        <div className="py-12 md:py-16 grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">F</span>
              </div>
              <span className="font-bold text-xl text-secondary-foreground">FABiBox</span>
            </a>
            <p className="text-secondary-foreground/70 mb-6 max-w-sm">
              Ứng dụng quản lý bán hàng thông minh dành cho chủ quán café, nhà hàng, shop bán lẻ.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3 mb-6">
              <a href="tel:1900000000" className="flex items-center gap-3 text-secondary-foreground/70 hover:text-primary transition-colors">
                <Phone size={18} />
                <span>1900 0000 00</span>
              </a>
              <a href="mailto:support@fabibox.vn" className="flex items-center gap-3 text-secondary-foreground/70 hover:text-primary transition-colors">
                <Mail size={18} />
                <span>support@fabibox.vn</span>
              </a>
              <div className="flex items-start gap-3 text-secondary-foreground/70">
                <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                <span>Tòa nhà ABC, 123 Đường XYZ, Quận 1, TP. Hồ Chí Minh</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="font-semibold text-secondary-foreground mb-4">Sản phẩm</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary-foreground mb-4">Hỗ trợ</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-secondary-foreground mb-4">Công ty</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-secondary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-secondary-foreground/60 text-sm text-center md:text-left">
            © {currentYear} FABiBox by iPOS.vn. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-colors">
              Điều khoản sử dụng
            </a>
            <a href="#" className="text-secondary-foreground/60 hover:text-primary transition-colors">
              Chính sách bảo mật
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
