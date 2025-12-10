import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    caseType: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: 'Consultation Request Sent!',
        description: "We'll get back to you within 24 hours to schedule your consultation."
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        caseType: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+91 9423032838',
      description: 'Available 24/7 for emergencies'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'amruta@gmail.com',
      description: 'We respond within 2 hours'
    },
    {
      icon: MapPin,
      title: 'Office Location',
      content: 'Row House 10, Right Bhusari, Kothrud, Pune - 38',
      description: 'Monday to Saturday, 9 AM - 6 PM'
    },
    {
      icon: Clock,
      title: 'Consultation Hours',
      content: 'Mon-Sat: 9:00 AM - 6:00 PM',
      description: 'Sunday: Emergency consultations only'
    }
  ];

  const caseTypes = [
    'Society-Formation',
    'Conveyance / Deemed Conveyance',
    'Building Permits',
    'Construction Contract Review',
    'Property Dispute',
    'RERA Compliance',
    'Title Verification',
    'Arbitration/Mediation',
    'Other Legal Matter'
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Get Your Consultation
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to resolve your construction law matters? Contact Advocate Amruta Jagdhane
              today for expert legal guidance tailored to your specific needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-slide-up">
              <Card className="shadow-custom-lg bg-gradient-card">
                <CardHeader>
                  <CardTitle className="text-2xl text-primary flex items-center">
                    <Send className="h-6 w-6 mr-2 text-secondary" />
                    Schedule Your Consultation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                          Phone Number *
                        </label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 9423032838"
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="caseType" className="block text-sm font-medium text-foreground mb-2">
                        Type of Legal Matter *
                      </label>
                      <select
                        id="caseType"
                        name="caseType"
                        required
                        value={formData.caseType}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring bg-background"
                      >
                        <option value="">Select case type</option>
                        {caseTypes.map((type, index) => (
                          <option key={index} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Brief subject of your legal matter"
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please describe your legal matter in detail..."
                        rows={4}
                        className="w-full"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-primary hover:opacity-90 transition-opacity duration-200 py-3"
                    >
                      {isSubmitting ? (
                        'Sending Request...'
                      ) : (
                        <>
                          Send Consultation Request
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              
            </div>

            {/* Contact Information */}
            <div className="animate-fade-in">
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="hover-lift shadow-custom-md bg-gradient-card">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-secondary/10 p-3 rounded-lg">
                          <info.icon className="h-6 w-6 text-secondary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-primary mb-1">{info.title}</h3>
                          <p className="text-foreground font-medium">{info.content}</p>
                          <p className="text-sm text-muted-foreground">{info.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              
            </div>
          </div>

          {/* Location Map under form */}
              <div className="mt-8">
                <Card className="shadow-custom-lg bg-gradient-card">
                  <CardContent className="p-4">
                    <h3 className="text-xl font-bold text-primary mb-4 flex items-center">
                      <MapPin className="h-5 w-5 mr-2 text-secondary" />
                      Our Office Location
                    </h3>
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d378.5575156806026!2d73.78821796109348!3d18.50993436662414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2be4e63c1239f%3A0xa3b218fd938d4775!2sRunwal%20Paradise%2C%2014%2C%20Road%2C%20Right%2C%20Bhusari%20Colony%2C%20Kothrud%2C%20Pune%2C%20Maharashtra%20411038!5e0!3m2!1sen!2sin!4v1758959370527!5m2!1sen!2sin"
                      width="100%"
                      height="250"
                      style={{ border: 0 }}
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="rounded-lg"
                    ></iframe>
                  </CardContent>
                </Card>
              </div>

          {/* CTA Section */}
          {/* <div className="mt-12 text-center bg-gradient-primary p-8 rounded-xl shadow-custom-lg animate-scale-in"> */}
           {/* Why Choose Us */}
              <Card className="mt-8 shadow-custom-lg bg-gradient-secondary text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Why Choose Our Services?
                  </h3>
                  <ul className="space-y-3 text-white/90">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                      Free initial consultation to understand your case
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                      Transparent pricing with no hidden costs
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                      Regular updates throughout your case
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                      15+ years of specialized experience
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                      Personalized attention to every client
                    </li>
                  </ul>
                </CardContent>
              </Card>
          {/* </div> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;
