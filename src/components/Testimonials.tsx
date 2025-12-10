import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Real Estate Developer',
      content: 'Advocate Amruta Jagdhane helped us navigate complex RERA compliance issues for our residential project. Her expertise saved us both time and money while ensuring full regulatory compliance.',
      rating: 5,
      project: 'Residential Complex Development'
    },
    {
      name: 'Priya Sharma',
      role: 'Homeowner',
      content: 'When we faced a property title dispute, Amruta provided exceptional legal support. She resolved the matter efficiently and kept us informed throughout the process. Highly recommended!',
      rating: 5,
      project: 'Property Title Dispute'
    },
    {
      name: 'Construction Plus Pvt Ltd',
      role: 'Construction Company',
      content: 'Our construction contracts are now bulletproof thanks to Advocate Jagdhanes thorough review and expert advice. She understands the industry and provides practical solutions.',
      rating: 5,
      project: 'Contract Review & Drafting'
    },
    {
      name: 'Amit Patel',
      role: 'Property Investor',
      content: 'The due diligence service provided by Amruta was comprehensive and detailed. Her risk assessment helped us make informed investment decisions with complete confidence.',
      rating: 5,
      project: 'Investment Due Diligence'
    },
    {
      name: 'Sunita Desai',
      role: 'Individual Client',
      content: 'Professional, knowledgeable, and responsive. Advocate Jagdhane successfully resolved our boundary dispute with the neighbor. Her approach was both diplomatic and effective.',
      rating: 5,
      project: 'Boundary Dispute Resolution'
    },
    {
      name: 'Metro Builders Group',
      role: 'Construction Firm',
      content: 'Working with Amruta has been a game-changer for our business. Her proactive approach to legal compliance has prevented numerous potential issues in our projects.',
      rating: 5,
      project: 'Ongoing Legal Advisory'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating ? 'text-secondary fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Client Testimonials
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it. See what our satisfied clients have to say 
              about our construction law services and expertise.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index} 
                className="hover-lift shadow-custom-md bg-gradient-card relative group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  {/* Quote Icon */}
                  <Quote className="h-8 w-8 text-secondary/30 mb-4" />
                  
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Content */}
                  <p className="text-foreground leading-relaxed mb-6 italic">
                    "{testimonial.content}"
                  </p>

                  {/* Client Info */}
                  <div className="border-t border-border pt-4">
                    <h4 className="font-semibold text-primary">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-secondary mt-1 font-medium">
                      Case: {testimonial.project}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Overall Stats */}
          <div className="mt-16 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="animate-scale-in">
                <div className="text-4xl font-bold text-secondary mb-2">500+</div>
                <div className="text-muted-foreground">Happy Clients</div>
              </div>
              <div className="animate-scale-in" style={{ animationDelay: '0.2s' }}>
                <div className="text-4xl font-bold text-secondary mb-2">95%</div>
                <div className="text-muted-foreground">Success Rate</div>
              </div>
              <div className="animate-scale-in" style={{ animationDelay: '0.4s' }}>
                <div className="text-4xl font-bold text-secondary mb-2">15+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;