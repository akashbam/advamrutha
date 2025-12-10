import { useState } from 'react';
import { Building, FileCheck, Users, Scale } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const PracticeAreas = () => {
  const [activeArea, setActiveArea] = useState('society-formation');

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const practiceAreas = [
    {
      id: 'society-formation',
      icon: Building,
      title: 'SOCIETY FORMATION AND HANDOVER PROCESS BY BUILDER',
      description:
        'Complete guidance on co-operative housing society formation, registration, and builder handover processes. We assist in documentation, legal compliance, and smooth transition from builder to society management.',
      services: [
        'Society registration and incorporation',
        'Builder handover documentation',
        'Bye-laws drafting and approval',
        'Managing committee formation',
        'Share certificate issuance',
        'Handover process compliance',
      ],
    },
    {
      id: 'conveyance',
      icon: FileCheck,
      title: 'Conveyance, Deemed Conveyance of Co-operative Housing Societies',
      description:
        'Expert handling of conveyance and deemed conveyance matters for co-operative housing societies. We ensure proper transfer of land and building ownership from builder/developer to the society.',
      services: [
        'Conveyance deed execution',
        'Deemed conveyance applications',
        'Title clearance and verification',
        'Registrar compliance',
        'Documentation and approvals',
        'Legal dispute resolution',
      ],
    },
    {
      id: 'consultancy',
      icon: Users,
      title: 'Legal Consultancy on Annual Basis',
      description:
        'Comprehensive annual legal consultancy services for co-operative housing societies, providing ongoing legal support, compliance guidance, and advisory services throughout the year.',
      services: [
        'Regular legal advisory',
        'Compliance monitoring',
        'Documentation review',
        'Meeting attendance and guidance',
        'Dispute prevention strategies',
        'Annual compliance reports',
      ],
    },
    {
      id: 'property-law',
      icon: Scale,
      title: 'Property Law Cases / Property Transfer',
      description:
        'Specialized handling of property law cases, transfer matters, and related legal proceedings. We provide expert representation in property disputes and transfer documentation.',
      services: [
        'Property transfer documentation',
        'Title dispute resolution',
        'Registration and stamp duty matters',
        'Property litigation',
        'Ownership verification',
        'Legal clearance certificates',
      ],
    },
  ];

  const currentArea = practiceAreas.find((a) => a.id === activeArea)!;

  return (
    <section id="practice-areas" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Practice Areas
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Specialized legal services for co-operative housing societies,
              conveyance matters, and property law cases.
            </p>
          </div>

          {/* Desktop / Tablet Layout */}
          <div className="hidden md:grid lg:grid-cols-4 gap-6">
            {/* Hover Menu */}
            <div className="col-span-1 flex flex-col gap-3">
              {practiceAreas.map((area) => (
                <div
                  key={area.id}
                  onMouseEnter={() => setActiveArea(area.id)}
                  className={`cursor-pointer border rounded-lg p-4 text-center transition-all duration-300 
                  ${
                    activeArea === area.id
                      ? 'bg-secondary text-white border-secondary'
                      : 'border-secondary/20 hover:border-secondary'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <area.icon className="h-6 w-6" />
                    <span className="font-medium text-sm md:text-base leading-snug break-words whitespace-normal">
                      {area.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hover Content */}
            <div className="col-span-3">
              <Card className="shadow-custom-lg bg-gradient-card">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <currentArea.icon className="h-16 w-16 text-secondary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-primary mb-6 break-words whitespace-normal">
                      {currentArea.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed break-words whitespace-normal">
                      {currentArea.description}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-4">
                        Our Services Include:
                      </h4>
                      <ul className="space-y-3">
                        {currentArea.services.map((service, index) => (
                          <li
                            key={index}
                            className="text-foreground flex items-start text-sm md:text-base leading-snug break-words whitespace-normal"
                          >
                            <div className="w-2 h-2 bg-secondary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                            <span className="break-words whitespace-normal">{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-center items-center text-center">
                      <div className="bg-gradient-primary p-6 rounded-xl text-white mb-4">
                        <h4 className="text-lg font-bold mb-2">
                          Need Expert Assistance?
                        </h4>
                        <p className="text-white/90 mb-4">
                          Get personalized legal guidance for your specific
                          requirements.
                        </p>
                        <Button
                          onClick={() => scrollToSection('contact')}
                          variant="secondary"
                          className="hover-glow"
                        >
                          Get Consultation
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden flex flex-col gap-6">
            {practiceAreas.map((area) => (
              <Card key={area.id} className="shadow-custom-lg bg-gradient-card">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <area.icon className="h-12 w-12 text-secondary mx-auto mb-3" />
                    <h3 className="text-xl font-bold text-primary mb-4 break-words whitespace-normal">
                      {area.title}
                    </h3>
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {area.description}
                    </p>
                  </div>

                  <h4 className="text-lg font-semibold text-primary mb-4">
                    Our Services Include:
                  </h4>
                  <ul className="space-y-3 mb-6">
                    {area.services.map((service, index) => (
                      <li
                        key={index}
                        className="text-foreground flex items-start text-sm leading-snug break-words whitespace-normal"
                      >
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="text-center">
                    <Button
                      onClick={() => scrollToSection('contact')}
                      variant="secondary"
                      className="hover-glow"
                    >
                      Get Consultation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-primary p-8 rounded-xl shadow-custom-lg animate-scale-in mt-16">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need Expert Legal Advice?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Don't navigate complex construction law matters alone. Get
              personalized legal guidance from an experienced advocate who
              understands your challenges.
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
    </section>
  );
};

export default PracticeAreas;
