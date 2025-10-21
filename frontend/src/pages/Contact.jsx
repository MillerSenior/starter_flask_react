import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Globe,
  Twitter,
  Linkedin,
  Github,
  Users,
  HeadphonesIcon,
  BookOpen,
  HelpCircle
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(''), 3000);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Get help via email",
      value: "support@example.com",
      action: "mailto:support@example.com",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call us directly",
      value: "+1 (555) 123-4567",
      action: "tel:+15551234567",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our team",
      value: "Available 24/7",
      action: "#",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: MapPin,
      title: "Office Location",
      description: "Visit our headquarters",
      value: "123 Tech Street, San Francisco, CA 94105",
      action: "#",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  const supportCategories = [
    {
      icon: HeadphonesIcon,
      title: "Technical Support",
      description: "Help with technical issues and troubleshooting",
      topics: ["Bug Reports", "Installation Issues", "Performance Problems"]
    },
    {
      icon: Users,
      title: "Account & Billing",
      description: "Questions about your account and billing",
      topics: ["Account Management", "Billing Inquiries", "Subscription Changes"]
    },
    {
      icon: BookOpen,
      title: "Documentation",
      description: "Guides and tutorials for using our platform",
      topics: ["Getting Started", "API Documentation", "Best Practices"]
    },
    {
      icon: HelpCircle,
      title: "General Inquiries",
      description: "Other questions and feedback",
      topics: ["Partnerships", "Press Inquiries", "Feature Requests"]
    }
  ];

  const faqs = [
    {
      question: "What are your support hours?",
      answer: "Our support team is available 24/7 for enterprise customers and Monday-Friday 9AM-6PM EST for standard plans."
    },
    {
      question: "How quickly can I expect a response?",
      answer: "We typically respond to email inquiries within 24 hours. Enterprise customers receive priority support with faster response times."
    },
    {
      question: "Do you offer training and onboarding?",
      answer: "Yes! We offer comprehensive onboarding for enterprise customers, including personalized training sessions and documentation."
    },
    {
      question: "Can I schedule a demo?",
      answer: "Absolutely! Use the contact form or call us directly to schedule a personalized demo of our platform."
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 md:p-12 text-white">
        <div className="max-w-4xl">
          <Badge className="mb-4 bg-white/20 text-white border-white/30">
            Get in Touch
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            We're Here to Help
          </h1>
          <p className="text-xl text-green-100 mb-6">
            Have questions? Need support? Our dedicated team is ready to assist you on your journey.
          </p>
          <div className="flex items-center space-x-2 text-green-100">
            <Clock className="h-5 w-5" />
            <span>Average response time: 2 hours</span>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-8">Contact Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactMethods.map((method, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="text-center">
                <div className={`w-12 h-12 rounded-lg ${method.bgColor} flex items-center justify-center mx-auto mb-4`}>
                  <method.icon className={`h-6 w-6 ${method.color}`} />
                </div>
                <CardTitle className="text-lg">{method.title}</CardTitle>
                <CardDescription>{method.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="font-medium text-gray-900 mb-3">{method.value}</p>
                <Button variant="outline" size="sm" className="w-full">
                  {method.action.startsWith('mailto') || method.action.startsWith('tel') ? (
                    <a href={method.action} className="flex items-center space-x-2">
                      <Send className="h-4 w-4" />
                      <span>Contact</span>
                    </a>
                  ) : (
                    <span className="flex items-center space-x-2">
                      <Send className="h-4 w-4" />
                      <span>Connect</span>
                    </span>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Contact Form and Support Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle>Send us a Message</CardTitle>
            <CardDescription>
              Fill out the form below and we'll get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submitStatus === 'success' && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                Thank you for your message! We'll get back to you soon.
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject *</Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </div>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Support Categories */}
        <div>
          <h3 className="text-xl font-bold mb-6">Support Categories</h3>
          <div className="space-y-4">
            {supportCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                      <category.icon className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {category.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2">
                    {category.topics.map((topic, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
          <CardDescription>
            Quick answers to common questions about our services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="space-y-2">
                <h4 className="font-medium text-gray-900">{faq.question}</h4>
                <p className="text-sm text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Social Media and Office Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Social Media */}
        <Card>
          <CardHeader>
            <CardTitle>Connect With Us</CardTitle>
            <CardDescription>
              Follow us on social media for updates and tips
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-4">
              <Button variant="outline" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <Globe className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-4 text-sm text-gray-600">
              <p>Join our community of developers and businesses building amazing things.</p>
            </div>
          </CardContent>
        </Card>

        {/* Office Hours */}
        <Card>
          <CardHeader>
            <CardTitle>Office Hours</CardTitle>
            <CardDescription>
              When our team is available to help you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Monday - Friday</span>
                <span className="text-gray-600">9:00 AM - 6:00 PM EST</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Saturday</span>
                <span className="text-gray-600">10:00 AM - 4:00 PM EST</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Sunday</span>
                <span className="text-gray-600">Closed</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="font-medium">Enterprise Support</span>
                <Badge variant="outline" className="text-green-600 border-green-600">
                  24/7 Available
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contact;