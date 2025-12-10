import { Scale, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const practiceAreas = [
    'Construction Contracts',
    'Property Disputes',
    'RERA Compliance',
    'Building Permits',
    'Title Verification',
    'Legal Advisory'
  ];

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Practice Areas', id: 'practice-areas' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <footer className="bg-primary text-white relative">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Scale className="h-8 w-8 text-secondary" />
              <div>
                <h3 className="text-xl font-bold">Advocate Amruta Jagdhane</h3>
                <p className="text-sm text-white/80"></p>
              </div>
            </div>
            <p className="text-white/80 leading-relaxed mb-6">
              Expert legal solutions for building and construction matters. Protecting your 
              interests with 15+ years of specialized experience in construction law.
            </p>
            <div className="flex items-center space-x-2 text-white/80">
              <span className="text-secondary font-semibold">15+</span>
              <span>Years Experience</span>
              <span className="mx-2">•</span>
              <span className="text-secondary font-semibold">500+</span>
              <span>Cases Resolved</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/80 hover:text-secondary transition-colors duration-200 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Practice Areas</h4>
            <ul className="space-y-3">
              {practiceAreas.map((area, index) => (
                <li key={index} className="text-white/80 hover:text-secondary transition-colors duration-200 cursor-pointer">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">+91 9423032838</p>
                  <p className="text-sm text-white/80">24/7 Emergency Support</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">amruta@lawfirm.com</p>
                  <p className="text-sm text-white/80">Response within 2 hours</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium">Runwal paradise</p>
                  <p className="text-white font-medium">row house-10, pune - 411038</p>
                  <p className="text-sm text-white/80">Mon-Sat: 9 AM - 6 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="text-center">
            <h4 className="text-2xl font-bold mb-4">Need Legal Assistance?</h4>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Don't let construction law issues become bigger problems. Get expert legal guidance today.
            </p>
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              variant="secondary"
              className="hover-glow"
            >
              Get Consultation
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 bg-primary-light">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/80 text-sm mb-4 md:mb-0">
              © 2024 Advocate Amruta Jagdhane. All rights reserved. | 
              <span className="mx-2">Privacy Policy</span> | 
              <span className="mx-2">Terms of Service</span> |
              <span className="mx-2">Legal Disclaimer</span>
            </div>
            <div className="text-white/80 text-sm">
              Website designed for professional legal services
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <Button
        onClick={scrollToTop}
        size="sm"
        className="fixed bottom-8 right-8 z-40 bg-secondary hover:bg-secondary-light shadow-custom-lg hover-lift animate-pulse-glow"
      >
        <ArrowUp className="h-4 w-4" />
      </Button>
    </footer>
  );
};

export default Footer;