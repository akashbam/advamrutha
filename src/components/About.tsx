import { Award, Users, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import lawyerPortrait from '@/assets/my-image.jpg';

const About = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    {
      icon: Award,
      number: '15+',
      label: 'Years Experience',
    },
    {
      icon: Users,
      number: '500+',
      label: 'Happy Clients',
    },
    {
      icon: Clock,
      number: '24/7',
      label: 'Support Available',
    },
    {
      icon: Shield,
      number: '95%',
      label: 'Success Rate',
    },
  ];

  return (
    <section id="about" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Meet Advocate Amruta Jagdhane
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A dedicated legal professional specializing in construction and building law, 
              committed to protecting your interests in complex legal matters.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="animate-slide-up">
              <div className="relative">
                <img
                  src={lawyerPortrait}
                  alt="Advocate Amruta Jagdhane"
                  className="w-full h-[600px] object-cover rounded-xl shadow-custom-lg hover-lift"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-xl"></div>
              </div>
            </div>

            {/* Content */}
            <div className="animate-fade-in">
              <h3 className="text-3xl font-bold text-primary mb-6">
                Your Trusted Construction Law Expert
              </h3>
              
              <div className="space-y-4 text-lg text-foreground leading-relaxed mb-8">
                <p>
                  With over 15 years of dedicated experience in conveyance and co-operative housing law, 
                  Advocate Amruta Jagdhane specializes in society formation, deemed conveyance, and 
                  property transfer matters.
                </p>
                
                <p>
                  Her expertise focuses on co-operative housing societies, legal consultancy, and 
                  property law cases, providing comprehensive solutions for society members, developers, 
                  and property owners.
                </p>
              </div>

              {/* Qualifications */}
              <div className="bg-gradient-card p-6 rounded-lg shadow-custom-md mb-8">
                <h4 className="text-xl font-semibold text-primary mb-4">Qualifications & Expertise</h4>
                <ul className="space-y-2 text-foreground">
                  <li>• LLB from Maharashtra National Law University</li>
                  <li>• Specialized in Co-operative Housing Society Law</li>
                  <li>• Member of Bar Council of Maharashtra</li>
                  <li>• Expert in Conveyance and Deemed Conveyance</li>
                  <li>• Property Law and Transfer Documentation</li>
                </ul>
              </div>

              <Button
                onClick={() => scrollToSection('contact')}
                size="lg"
                className="bg-gradient-primary hover:opacity-90 transition-opacity duration-200"
              >
                Schedule a Consultation
              </Button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="text-center hover-lift bg-gradient-card shadow-custom-md">
                  <CardContent className="p-6">
                    <stat.icon className="h-12 w-12 text-secondary mx-auto mb-4" />
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;