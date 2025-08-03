import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calculator, 
  Zap, 
  FileText, 
  Settings, 
  Lightbulb, 
  Shield,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Services() {
  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Electrical System Design",
      description: "Complete electrical system design for industrial, commercial, and residential projects.",
      features: [
        "Single-line diagrams",
        "Schematic drawings", 
        "Panel layouts",
        "Wiring diagrams",
        "Power distribution design"
      ],
      price: "$25-60/hour",
      deliveryTime: "3-7 days"
    },
    {
      icon: <Calculator className="h-8 w-8" />,
      title: "Cost Estimation",
      description: "Accurate cost estimation and quantity takeoff for electrical projects.",
      features: [
        "Material quantity calculations",
        "Labor cost estimation",
        "Equipment pricing",
        "Project timeline estimation",
        "BOQ (Bill of Quantities)"
      ],
      price: "$20-50/hour",
      deliveryTime: "2-5 days"
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "AutoCAD Electrical Drawings",
      description: "Professional CAD drawings and technical documentation.",
      features: [
        "2D electrical drawings",
        "Technical specifications",
        "As-built drawings",
        "Electrical layouts",
        "Symbol libraries"
      ],
      price: "$15-40/hour",
      deliveryTime: "1-4 days"
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Load Calculations",
      description: "Comprehensive electrical load analysis and calculations.",
      features: [
        "Demand load calculations",
        "Branch circuit sizing",
        "Feeder calculations",
        "Service sizing",
        "Voltage drop analysis"
      ],
      price: "$30-70/hour",
      deliveryTime: "2-3 days"
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Lighting Design",
      description: "Energy-efficient lighting design and illumination calculations.",
      features: [
        "Lighting layouts",
        "Lux calculations",
        "Energy efficiency analysis",
        "Emergency lighting",
        "LED retrofit designs"
      ],
      price: "$25-55/hour",
      deliveryTime: "2-5 days"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safety & Compliance",
      description: "Electrical safety analysis and code compliance review.",
      features: [
        "Code compliance review",
        "Safety assessments",
        "Grounding systems",
        "Protection coordination",
        "Arc flash studies"
      ],
      price: "$35-80/hour",
      deliveryTime: "3-7 days"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Professional Electrical Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Comprehensive electrical design and estimation services for projects of all sizes. 
              From concept to completion, I deliver quality work on time and within budget.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-2">
                ⚡ Fast Delivery
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                🎯 Accurate Estimates
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                📐 Professional CAD
              </Badge>
              <Badge variant="secondary" className="text-sm px-4 py-2">
                ✅ Code Compliant
              </Badge>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="p-3 bg-primary/10 rounded-lg text-primary">
                        {service.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline">{service.price}</Badge>
                          <Badge variant="secondary">{service.deliveryTime}</Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className="w-full">
                      <Link to="/contact">
                        Get Quote <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                How I Work
              </h2>
              <p className="text-lg text-muted-foreground">
                Simple, efficient process to deliver quality results
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Project Discussion",
                  description: "We discuss your requirements, scope, and timeline"
                },
                {
                  step: "02", 
                  title: "Proposal & Quote",
                  description: "Detailed proposal with clear pricing and deliverables"
                },
                {
                  step: "03",
                  title: "Design & Execution",
                  description: "Professional work using industry-standard software"
                },
                {
                  step: "04",
                  title: "Delivery & Support",
                  description: "Final deliverables with revisions and ongoing support"
                }
              ].map((process, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {process.step}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {process.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {process.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get a free consultation and detailed quote for your electrical project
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
}