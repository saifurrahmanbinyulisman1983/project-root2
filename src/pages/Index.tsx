import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Calculator, 
  FileText, 
  Settings, 
  ArrowRight, 
  CheckCircle, 
  Star,
  Users,
  Award,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Electrical Design",
      description: "Complete electrical system design for industrial, commercial, and residential projects.",
      price: "From $25/hour"
    },
    {
      icon: <Calculator className="h-8 w-8" />,
      title: "Cost Estimation",
      description: "Accurate cost estimation and quantity takeoff for electrical projects.",
      price: "From $20/hour"
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "CAD Drawings",
      description: "Professional AutoCAD electrical drawings and technical documentation.",
      price: "From $15/hour"
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Load Calculations",
      description: "Comprehensive electrical load analysis and calculations.",
      price: "From $30/hour"
    }
  ];

  const stats = [
    { icon: <Users className="h-6 w-6" />, number: "100+", label: "Projects Completed" },
    { icon: <Award className="h-6 w-6" />, number: "6+", label: "Years Experience" },
    { icon: <Star className="h-6 w-6" />, number: "5.0", label: "Client Rating" },
    { icon: <Clock className="h-6 w-6" />, number: "24hr", label: "Response Time" }
  ];

  const testimonials = [
    {
      quote: "Exceptional work quality and attention to detail. The electrical design was flawless.",
      author: "Ahmad Suryanto",
      company: "PT. Industrial Solutions"
    },
    {
      quote: "Professional service with accurate cost estimation. Helped us stay within budget.",
      author: "Sarah Chen", 
      company: "Green Valley Development"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <Badge variant="secondary" className="px-3 py-1">
                    ⚡ Professional Electrical Services
                  </Badge>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                  Expert Electrical
                  <span className="text-primary"> Design & Estimation</span>
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Professional electrical design and cost estimation services for industrial, 
                  commercial, and residential projects. Quality work delivered on time, every time.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" asChild>
                    <Link to="/contact">
                      Get Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link to="/portfolio">View Portfolio</Link>
                  </Button>
                </div>
                <div className="flex items-center space-x-6 mt-8 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Licensed Engineer</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>100+ Projects</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>24hr Response</span>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <Card className="p-8 bg-background/80 backdrop-blur-sm">
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="flex items-center justify-center mb-2 text-primary">
                          {stat.icon}
                        </div>
                        <div className="text-2xl font-bold text-foreground">{stat.number}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Professional Services
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive electrical engineering services to bring your projects to life
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto p-4 bg-primary/10 rounded-lg text-primary w-fit mb-4">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <Badge variant="outline">{service.price}</Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button size="lg" asChild>
                <Link to="/services">
                  View All Services <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Me Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Why Choose My Services?
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      title: "Expert Technical Knowledge",
                      description: "6+ years of experience in electrical design and cost estimation"
                    },
                    {
                      title: "Industry-Standard Software",
                      description: "Proficient in AutoCAD Electrical, SKM PowerTools, and DIALux"
                    },
                    {
                      title: "Code Compliant Designs", 
                      description: "All designs meet local and international electrical codes"
                    },
                    {
                      title: "Fast & Reliable Delivery",
                      description: "Projects delivered on time with 24-hour response guarantee"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button asChild>
                    <Link to="/about">
                      Learn More About Me <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              
              <Card className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Quick Facts</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Projects Completed:</span>
                    <span className="font-semibold">100+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Client Satisfaction:</span>
                    <span className="font-semibold">100%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Response Time:</span>
                    <span className="font-semibold">Within 24 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Specialization:</span>
                    <span className="font-semibold">Industrial & Commercial</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Client Testimonials
              </h2>
              <p className="text-xl text-muted-foreground">
                What clients say about working with me
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-8">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-lg text-muted-foreground mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-muted-foreground">{testimonial.company}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 to-primary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Get a free consultation and detailed quote for your electrical engineering needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Get Free Quote
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/portfolio">
                  View Portfolio
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;