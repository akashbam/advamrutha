import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg'; // Replace with a more professional legal background

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="max-w-5xl mx-auto text-center animate-fade-in">
          {/* Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-snug">
            EXPERT Legal Solutions for
            <span className="block bg-gradient-to-r from-secondary to-secondary-light bg-clip-text text-transparent">
              CONVEYANCE & DEEMED CONVEYANCE
            </span>
            <span className="block text-xl md:text-2xl font-medium mt-2">
              of Co-operative Housing Societies
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Advocate Amruta Jagdhane specializes in conveyance and deemed conveyance
            matters for housing societies, ensuring smooth ownership transfer and
            legal protection at every stage.
          </p>

          {/* Key Points */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-10 animate-slide-up">
            {[
              '15+ Years Experience',
              '500+ Cases Resolved',
              '24/7 Legal Support',
            ].map((point, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 text-white/90 text-sm md:text-base"
              >
                <CheckCircle className="h-5 w-5 text-secondary" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              className="bg-secondary hover:bg-secondary-light text-white px-8 py-4 text-lg font-semibold hover-lift shadow-custom-lg group"
            >
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Button
              onClick={() => scrollToSection('practice-areas')}
              variant="outline"
              size="lg"
              className="border-white text-black hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold hover-lift"
            >
              View Practice Areas
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
