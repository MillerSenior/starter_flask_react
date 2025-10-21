import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Code,
  Database,
  Globe,
  Zap,
  Shield,
  Users,
  Heart,
  Award,
  Target,
  Lightbulb,
  MessageSquare
} from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Code,
      title: "Modern Tech Stack",
      description: "Built with Flask, React, and PostgreSQL for optimal performance.",
      color: "text-blue-600"
    },
    {
      icon: Shield,
      title: "Secure Authentication",
      description: "JWT-based authentication with role-based access control.",
      color: "text-green-600"
    },
    {
      icon: MessageSquare,
      title: "Real-time Messaging",
      description: "iPhone-style messaging system with instant notifications.",
      color: "text-purple-600"
    },
    {
      icon: Users,
      title: "User Management",
      description: "Comprehensive user management with admin controls.",
      color: "text-orange-600"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized for speed with modern development practices.",
      color: "text-yellow-600"
    },
    {
      icon: Database,
      title: "Robust Database",
      description: "PostgreSQL database with proper relationships and migrations.",
      color: "text-red-600"
    }
  ];

  const teamMembers = [
    {
      name: "Development Team",
      role: "Full-Stack Engineers",
      description: "Passionate developers creating amazing web experiences.",
      avatar: "👨‍💻"
    },
    {
      name: "Design Team",
      role: "UI/UX Experts",
      description: "Creative minds focused on beautiful, intuitive interfaces.",
      avatar: "👩‍🎨"
    },
    {
      name: "Support Team",
      role: "Customer Success",
      description: "Dedicated professionals ensuring your success.",
      avatar: "👨‍💼"
    }
  ];

  const technologies = [
    { name: "Flask", icon: "🐍", color: "bg-green-100 text-green-800" },
    { name: "React", icon: "⚛️", color: "bg-blue-100 text-blue-800" },
    { name: "PostgreSQL", icon: "🐘", color: "bg-indigo-100 text-indigo-800" },
    { name: "Tailwind CSS", icon: "🎨", color: "bg-cyan-100 text-cyan-800" },
    { name: "ShadcnUI", icon: "✨", color: "bg-purple-100 text-purple-800" },
    { name: "JWT", icon: "🔐", color: "bg-red-100 text-red-800" }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
        <div className="max-w-4xl">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">
            About Our Platform
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Building Modern Web Experiences
          </h1>
          <p className="text-xl text-blue-100 mb-6">
            We're passionate about creating powerful, user-friendly applications that
            make a difference in people's digital lives.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Target className="h-6 w-6 text-blue-600" />
              <CardTitle>Our Mission</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              To empower businesses and individuals with cutting-edge web solutions
              that are both powerful and intuitive to use.
            </p>
            <p className="text-gray-600">
              We believe in the power of technology to transform ideas into reality,
              and we're committed to making that transformation as smooth as possible.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Lightbulb className="h-6 w-6 text-yellow-600" />
              <CardTitle>Our Vision</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              To be the leading platform for modern web application development,
              setting new standards for user experience and technical excellence.
            </p>
            <p className="text-gray-600">
              We envision a future where anyone can bring their digital ideas to life
              with the right tools and support.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Features Grid */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-gray-100 ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Technologies */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Technologies We Love</CardTitle>
          <CardDescription>
            Built with modern, proven technologies for reliability and performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full ${tech.color}`}
              >
                <span className="text-lg">{tech.icon}</span>
                <span className="font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Team Section */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-8">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="text-6xl mb-4">{member.avatar}</div>
                <CardTitle>{member.name}</CardTitle>
                <CardDescription>{member.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{member.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
            <p className="text-sm text-gray-600">Happy Users</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-green-600 mb-2">99.9%</div>
            <p className="text-sm text-gray-600">Uptime</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
            <p className="text-sm text-gray-600">Support</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-orange-600 mb-2">5★</div>
            <p className="text-sm text-gray-600">Rating</p>
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="text-center pt-8 pb-8">
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-8 w-8 text-red-500 mr-2" />
            <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
          </div>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join thousands of users who are already experiencing the power of our platform.
            Your journey to better web applications starts here.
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

export default About;