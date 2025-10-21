import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Code,
  Database,
  Globe,
  Zap,
  Shield,
  Smartphone,
  Cloud,
  Cpu,
  BarChart3,
  Settings,
  Users,
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react';

const Services = () => {
  const [selectedPlan, setSelectedPlan] = useState('starter');

  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom web applications built with modern frameworks and best practices.",
      features: ["React/Vue/Angular", "RESTful APIs", "Responsive Design", "Progressive Web Apps"],
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Database,
      title: "Database Solutions",
      description: "Scalable database architecture and optimization for your data needs.",
      features: ["PostgreSQL", "MongoDB", "Redis", "Database Optimization"],
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Shield,
      title: "Security & Authentication",
      description: "Enterprise-grade security with modern authentication systems.",
      features: ["JWT Authentication", "OAuth 2.0", "Role-based Access", "Security Audits"],
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      icon: Globe,
      title: "Cloud Deployment",
      description: "Seamless cloud deployment and scaling for your applications.",
      features: ["AWS/Azure/GCP", "Docker Containers", "Kubernetes", "CI/CD Pipelines"],
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      features: ["React Native", "Flutter", "iOS/Android Native", "App Store Deployment"],
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      icon: BarChart3,
      title: "Analytics & Monitoring",
      description: "Comprehensive analytics and monitoring solutions for your applications.",
      features: ["Real-time Analytics", "Performance Monitoring", "User Tracking", "Custom Dashboards"],
      color: "text-cyan-600",
      bgColor: "bg-cyan-50"
    }
  ];

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for small projects and startups',
      features: [
        'Up to 100 users',
        '10GB storage',
        'Basic analytics',
        'Email support',
        'API access',
        'Mobile app'
      ],
      excluded: ['Advanced analytics', 'Priority support', 'Custom integrations'],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'Ideal for growing businesses',
      features: [
        'Up to 1000 users',
        '100GB storage',
        'Advanced analytics',
        'Priority email support',
        'Full API access',
        'Mobile & desktop apps',
        'Custom integrations',
        'Advanced security features'
      ],
      excluded: ['Dedicated support'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Tailored solutions for large organizations',
      features: [
        'Unlimited users',
        'Unlimited storage',
        'Custom analytics',
        '24/7 phone support',
        'Advanced API features',
        'All platform access',
        'Custom integrations',
        'Enterprise security',
        'Dedicated account manager',
        'Custom training'
      ],
      excluded: [],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO at TechStart",
      content: "This platform transformed how we build and deploy applications. The speed and reliability are unmatched.",
      rating: 5,
      avatar: "👩‍💼"
    },
    {
      name: "Michael Chen",
      role: "Founder at DataFlow",
      content: "The best development platform we've ever used. It saved us months of development time.",
      rating: 5,
      avatar: "👨‍💻"
    },
    {
      name: "Emily Rodriguez",
      role: "Product Manager at InnovateCo",
      content: "Outstanding service and support. The team went above and beyond to help us succeed.",
      rating: 5,
      avatar: "👩‍💼"
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 md:p-12 text-white">
        <div className="max-w-4xl">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">
            Our Services
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to Succeed
          </h1>
          <p className="text-xl text-purple-100 mb-6">
            Comprehensive solutions for modern web development, from concept to deployment.
          </p>
          <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
            Explore Services <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Services Grid */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-8">Core Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${service.bgColor} flex items-center justify-center mb-4`}>
                  <service.icon className={`h-6 w-6 ${service.color}`} />
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Choose Your Plan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Flexible pricing options designed to grow with your business
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pricingPlans.map((plan) => (
            <Card key={plan.id} className={`relative ${plan.popular ? 'border-2 border-purple-500' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-purple-500 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                  {plan.excluded.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-gray-400">
                      <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${plan.popular ? 'bg-purple-600 hover:bg-purple-700' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  {plan.id === 'enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Technology Stack</CardTitle>
          <CardDescription>
            Built with cutting-edge technologies for optimal performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="frontend" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="frontend">Frontend</TabsTrigger>
              <TabsTrigger value="backend">Backend</TabsTrigger>
              <TabsTrigger value="infrastructure">Infrastructure</TabsTrigger>
            </TabsList>
            <TabsContent value="frontend" className="text-center py-6">
              <div className="flex flex-wrap justify-center gap-4">
                {['React', 'Vue.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Next.js'].map((tech) => (
                  <Badge key={tech} variant="outline" className="text-sm px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="backend" className="text-center py-6">
              <div className="flex flex-wrap justify-center gap-4">
                {['Node.js', 'Python', 'Flask', 'Django', 'PostgreSQL', 'MongoDB', 'Redis'].map((tech) => (
                  <Badge key={tech} variant="outline" className="text-sm px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="infrastructure" className="text-center py-6">
              <div className="flex flex-wrap justify-center gap-4">
                {['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Nginx', 'Vercel'].map((tech) => (
                  <Badge key={tech} variant="outline" className="text-sm px-3 py-1">
                    {tech}
                  </Badge>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Testimonials */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-8">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.content}"</p>
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="text-center pt-8 pb-8">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have transformed their business with our services.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg">Start Free Trial</Button>
            <Button size="lg" variant="outline">Schedule Demo</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Services;