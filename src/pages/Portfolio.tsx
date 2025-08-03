import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Factory, 
  Building2, 
  Home, 
  Zap, 
  Calculator,
  FileText,
  ExternalLink,
  Calendar,
  MapPin
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Portfolio() {
  const projects = [
    {
      title: "Manufacturing Plant Electrical Design",
      category: "Industrial",
      client: "PT. Industrial Solutions",
      location: "Jakarta, Indonesia",
      date: "2024",
      description: "Complete electrical design for a 5000 sqm manufacturing facility including power distribution, lighting, and motor control systems.",
      services: ["Electrical Design", "Load Calculations", "CAD Drawings", "Cost Estimation"],
      value: "$50,000",
      duration: "3 months",
      icon: <Factory className="h-6 w-6" />,
      image: "/api/placeholder/400/250",
      highlights: [
        "480V power distribution system",
        "50+ motor control circuits", 
        "LED lighting retrofit",
        "Emergency backup systems"
      ]
    },
    {
      title: "Commercial Office Building",
      category: "Commercial",
      client: "PT. Property Development",
      location: "Surabaya, Indonesia",
      date: "2024",
      description: "Electrical infrastructure design for 15-story office building with modern smart building systems.",
      services: ["System Design", "Lighting Design", "Cost Analysis", "Code Compliance"],
      value: "$75,000",
      duration: "4 months",
      icon: <Building2 className="h-6 w-6" />,
      image: "/api/placeholder/400/250",
      highlights: [
        "Smart lighting control systems",
        "High-efficiency power distribution",
        "Emergency evacuation systems",
        "Renewable energy integration"
      ]
    },
    {
      title: "Residential Complex Phase 1",
      category: "Residential",
      client: "Green Valley Development",
      location: "Bandung, Indonesia", 
      date: "2023",
      description: "Electrical master planning and design for 200-unit residential complex with sustainable energy solutions.",
      services: ["Master Planning", "Cost Estimation", "Technical Specifications"],
      value: "$30,000",
      duration: "2 months",
      icon: <Home className="h-6 w-6" />,
      image: "/api/placeholder/400/250",
      highlights: [
        "Solar panel integration",
        "Energy-efficient lighting",
        "Electric vehicle charging stations",
        "Smart home ready infrastructure"
      ]
    },
    {
      title: "Data Center Electrical Infrastructure",
      category: "Industrial",
      client: "TechCloud Indonesia",
      location: "Jakarta, Indonesia",
      date: "2023",
      description: "Critical power systems design for Tier III data center with redundant power supplies and cooling systems.",
      services: ["Critical Power Design", "UPS Systems", "Load Analysis", "Compliance Review"],
      value: "$120,000",
      duration: "5 months",
      icon: <Zap className="h-6 w-6" />,
      image: "/api/placeholder/400/250",
      highlights: [
        "N+1 redundant power systems",
        "2N UPS configuration",
        "Advanced monitoring systems",
        "Tier III compliance certification"
      ]
    },
    {
      title: "Hospital Electrical Upgrade",
      category: "Healthcare",
      client: "Rumah Sakit Medika",
      location: "Yogyakarta, Indonesia",
      date: "2023",
      description: "Complete electrical system upgrade for 300-bed hospital including emergency power and medical equipment systems.",
      services: ["System Upgrade", "Emergency Power", "Medical Gas Systems", "Cost Analysis"],
      value: "$90,000",
      duration: "6 months",
      icon: <Building2 className="h-6 w-6" />,
      image: "/api/placeholder/400/250",
      highlights: [
        "Isolated power systems for OR",
        "Emergency generator systems",
        "Medical equipment power quality",
        "Life safety compliance"
      ]
    },
    {
      title: "Shopping Mall Electrical Design",
      category: "Commercial",
      client: "Pacific Mall Group",
      location: "Medan, Indonesia",
      date: "2022",
      description: "Comprehensive electrical design for modern shopping mall with entertainment facilities and food court.",
      services: ["Full Electrical Design", "Lighting Design", "Fire Safety Systems"],
      value: "$85,000",
      duration: "4 months",
      icon: <Building2 className="h-6 w-6" />,
      image: "/api/placeholder/400/250",
      highlights: [
        "Dynamic lighting systems",
        "High-capacity escalator power",
        "Emergency evacuation lighting",
        "Energy management systems"
      ]
    }
  ];

  const stats = [
    { label: "Projects Completed", value: "100+", icon: <FileText className="h-6 w-6" /> },
    { label: "Total Project Value", value: "$2M+", icon: <Calculator className="h-6 w-6" /> },
    { label: "Years Experience", value: "6+", icon: <Calendar className="h-6 w-6" /> },
    { label: "Client Satisfaction", value: "100%", icon: <Zap className="h-6 w-6" /> }
  ];

  const categories = ["All", "Industrial", "Commercial", "Residential", "Healthcare"];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Portfolio & Case Studies
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Explore my recent electrical design and cost estimation projects across 
              various industries. Each project demonstrates technical excellence and 
              attention to detail.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="bg-background/80 backdrop-blur-sm rounded-lg p-6">
                  <div className="flex items-center justify-center mb-2 text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  className="min-w-[100px]"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                          {project.icon}
                        </div>
                        <div>
                          <Badge variant="secondary">{project.category}</Badge>
                          <div className="flex items-center space-x-1 mt-1 text-sm text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            <span>{project.location}</span>
                            <span>•</span>
                            <span>{project.date}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Project Details */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Client:</span>
                          <p className="font-medium">{project.client}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Value:</span>
                          <p className="font-medium">{project.value}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Duration:</span>
                          <p className="font-medium">{project.duration}</p>
                        </div>
                      </div>

                      {/* Services */}
                      <div>
                        <span className="text-sm text-muted-foreground mb-2 block">Services:</span>
                        <div className="flex flex-wrap gap-2">
                          {project.services.map((service, serviceIndex) => (
                            <Badge key={serviceIndex} variant="outline" className="text-xs">
                              {service}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Key Highlights */}
                      <div>
                        <span className="text-sm text-muted-foreground mb-2 block">Key Highlights:</span>
                        <ul className="text-sm space-y-1">
                          {project.highlights.map((highlight, highlightIndex) => (
                            <li key={highlightIndex} className="flex items-center space-x-2">
                              <div className="w-1 h-1 bg-primary rounded-full"></div>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button variant="outline" className="w-full">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Case Study
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Client Testimonials
              </h2>
              <p className="text-lg text-muted-foreground">
                What clients say about working with me
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  quote: "Exceptional work quality and attention to detail. The electrical design was flawless and delivered on time.",
                  author: "Ahmad Suryanto",
                  company: "PT. Industrial Solutions",
                  project: "Manufacturing Plant"
                },
                {
                  quote: "Professional service with accurate cost estimation. Helped us stay within budget while maintaining quality.",
                  author: "Sarah Chen",
                  company: "Green Valley Development", 
                  project: "Residential Complex"
                },
                {
                  quote: "Technical expertise is outstanding. The data center design exceeded our expectations for reliability.",
                  author: "Michael Johnson",
                  company: "TechCloud Indonesia",
                  project: "Data Center"
                }
              ].map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-4 italic">
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {testimonial.project}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Start Your Next Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Let's discuss how I can help bring your electrical project to life with 
              professional design and accurate cost estimation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Get Free Consultation
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/services">
                  View Services
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}