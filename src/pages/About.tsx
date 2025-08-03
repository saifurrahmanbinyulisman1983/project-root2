import { Layout } from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  User, 
  Award, 
  BookOpen, 
  Briefcase, 
  Monitor,
  CheckCircle,
  Download,
  Mail
} from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  const skills = [
    "AutoCAD Electrical",
    "Electrical Design", 
    "Cost Estimation",
    "Load Calculations",
    "Panel Design",
    "Lighting Design",
    "Power Systems",
    "Project Management",
    "Technical Documentation",
    "Code Compliance"
  ];

  const software = [
    "AutoCAD Electrical",
    "AutoCAD",
    "SKM PowerTools", 
    "DIALux",
    "Microsoft Office",
    "Project Management Tools"
  ];

  const experience = [
    {
      role: "Electrical Design Engineer",
      company: "PT. Engineering Solutions",
      period: "2020 - Present",
      description: "Lead electrical design projects for industrial facilities, including power distribution, lighting, and control systems."
    },
    {
      role: "Cost Estimator",
      company: "Construction Consultant",
      period: "2018 - 2020", 
      description: "Prepared detailed cost estimates for electrical installations in commercial and residential projects."
    },
    {
      role: "CAD Drafter",
      company: "Design Studio",
      period: "2016 - 2018",
      description: "Created technical drawings and electrical schematics using AutoCAD for various engineering projects."
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  About Me
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  I'm a professional electrical engineer with over 6 years of experience in 
                  electrical design, cost estimation, and project management. I specialize in 
                  delivering high-quality, code-compliant electrical solutions for various 
                  industries.
                </p>
                <div className="flex flex-wrap gap-3 mb-8">
                  <Badge variant="secondary">✅ Licensed Engineer</Badge>
                  <Badge variant="secondary">🎯 100+ Projects Completed</Badge>
                  <Badge variant="secondary">⭐ 5-Star Reviews</Badge>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild>
                    <Link to="/contact">
                      <Mail className="mr-2 h-4 w-4" />
                      Contact Me
                    </Link>
                  </Button>
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <Card className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">John Doe</h3>
                      <p className="text-muted-foreground">Electrical Design Engineer</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Experience:</span>
                      <span className="font-medium">6+ Years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Projects:</span>
                      <span className="font-medium">100+</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Specialization:</span>
                      <span className="font-medium">Industrial & Commercial</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium">Indonesia</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-6 w-6 text-primary" />
                    <span>Core Skills</span>
                  </CardTitle>
                  <CardDescription>
                    Technical expertise and professional capabilities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {skills.map((skill, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Monitor className="h-6 w-6 text-primary" />
                    <span>Software Proficiency</span>
                  </CardTitle>
                  <CardDescription>
                    Industry-standard tools and software
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {software.map((soft, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm">{soft}</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full mx-0.5 ${
                                i < 4 ? 'bg-primary' : 'bg-muted'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-16 bg-muted/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Professional Experience
              </h2>
              <p className="text-lg text-muted-foreground">
                Career highlights and key achievements
              </p>
            </div>

            <div className="space-y-8">
              {experience.map((exp, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <CardTitle className="flex items-center space-x-2">
                          <Briefcase className="h-5 w-5 text-primary" />
                          <span>{exp.role}</span>
                        </CardTitle>
                        <CardDescription className="mt-1">
                          {exp.company}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="self-start sm:self-center mt-2 sm:mt-0">
                        {exp.period}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{exp.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Education & Certifications
              </h2>
              <p className="text-lg text-muted-foreground">
                Academic background and professional certifications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    <span>Education</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Bachelor of Electrical Engineering</h4>
                    <p className="text-muted-foreground">University of Indonesia</p>
                    <Badge variant="outline">2012 - 2016</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-6 w-6 text-primary" />
                    <span>Certifications</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Professional Engineer (PE)</h4>
                    <p className="text-muted-foreground">Indonesian Institute of Engineers</p>
                    <Badge variant="outline">2018</Badge>
                  </div>
                  <div>
                    <h4 className="font-semibold">AutoCAD Certified Professional</h4>
                    <p className="text-muted-foreground">Autodesk</p>
                    <Badge variant="outline">2017</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Let's Work Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Ready to bring your electrical project to life? Let's discuss how I can help 
              you achieve your goals with professional design and accurate cost estimation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/contact">
                  Start Your Project
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/portfolio">
                  View My Work
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );