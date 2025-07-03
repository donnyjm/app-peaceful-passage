import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Sidebar from "@/components/layout/sidebar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HelpCircle, Phone, Mail, MessageCircle, BookOpen, Clock, Users } from "lucide-react";

export default function Help() {
  const userId = 1;

  const { data: dashboardData } = useQuery({
    queryKey: [`/api/dashboard/${userId}`],
  });

  const faqs = [
    {
      question: "How long does the entire process typically take?",
      answer: "The administrative process after a death typically takes 6-12 months when done manually. With Peaceful Passage, most families complete the essential tasks within 4-8 weeks, depending on the complexity of the estate and your pace."
    },
    {
      question: "What documents do I need to get started?",
      answer: "The most important document to start with is the official death certificate. You'll also want to gather the will, life insurance policies, bank statements, and any other financial or legal documents. Our AI will help identify what else you need as you progress."
    },
    {
      question: "Is my personal information secure?",
      answer: "Absolutely. We use end-to-end encryption, secure cloud storage, and are fully GDPR compliant. Your documents are automatically deleted after one year, and we never share your information with third parties."
    },
    {
      question: "What if I get stuck on a task?",
      answer: "Our support team is specially trained to help families during this difficult time. You can reach out via chat, email, or phone, and we'll provide compassionate guidance to help you move forward."
    },
    {
      question: "Can I take breaks and come back later?",
      answer: "Of course. There's no rush - work at your own pace. Your progress is automatically saved, and you can return anytime. Many families find it helpful to tackle a few tasks at a time rather than trying to do everything at once."
    },
    {
      question: "How does the AI assistance work?",
      answer: "Our AI analyzes your uploaded documents to extract key information and automatically generates personalized task lists. It also provides guidance on next steps and can identify potential issues before they become problems."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header user={dashboardData?.user} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h2 className="text-3xl font-semibold text-foreground mb-2">
                Help & Support
              </h2>
              <p className="text-lg text-muted-foreground">
                We're here to support you through this difficult time with compassionate guidance and expert assistance.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {/* Contact Methods */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-foreground">Get in Touch</h3>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col items-center p-4 border rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                        <Phone className="h-8 w-8 text-primary mb-3" />
                        <h4 className="font-medium text-foreground mb-1">Phone Support</h4>
                        <p className="text-sm text-muted-foreground text-center mb-3">
                          Speak with our compassionate team
                        </p>
                        <Button variant="outline" size="sm">
                          Call Now
                        </Button>
                      </div>
                      
                      <div className="flex flex-col items-center p-4 border rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                        <MessageCircle className="h-8 w-8 text-primary mb-3" />
                        <h4 className="font-medium text-foreground mb-1">Live Chat</h4>
                        <p className="text-sm text-muted-foreground text-center mb-3">
                          Instant help when you need it
                        </p>
                        <Button variant="outline" size="sm">
                          Start Chat
                        </Button>
                      </div>
                      
                      <div className="flex flex-col items-center p-4 border rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                        <Mail className="h-8 w-8 text-primary mb-3" />
                        <h4 className="font-medium text-foreground mb-1">Email Support</h4>
                        <p className="text-sm text-muted-foreground text-center mb-3">
                          Detailed assistance via email
                        </p>
                        <Button variant="outline" size="sm">
                          Send Email
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Contact Form */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-xl font-semibold text-foreground">Send us a Message</h3>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1">
                            First Name
                          </label>
                          <Input placeholder="Your first name" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1">
                            Last Name
                          </label>
                          <Input placeholder="Your last name" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">
                          Email
                        </label>
                        <Input type="email" placeholder="your.email@example.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">
                          How can we help?
                        </label>
                        <Textarea 
                          placeholder="Please describe what you need assistance with..."
                          rows={4}
                        />
                      </div>
                      <Button className="w-full">
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* FAQ */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <BookOpen className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold text-foreground">Frequently Asked Questions</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-border pb-4 last:border-b-0">
                          <h4 className="font-medium text-foreground mb-2">
                            {faq.question}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {/* Support Hours */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold text-foreground">Support Hours</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Monday - Friday</span>
                      <span className="text-sm font-medium text-foreground">8 AM - 8 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Saturday</span>
                      <span className="text-sm font-medium text-foreground">10 AM - 6 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Sunday</span>
                      <span className="text-sm font-medium text-foreground">12 PM - 5 PM EST</span>
                    </div>
                    <div className="mt-4 pt-3 border-t border-border">
                      <p className="text-xs text-muted-foreground">
                        Emergency support available 24/7 for urgent matters
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Resources */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-foreground">Helpful Resources</h3>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="ghost" className="w-full justify-start">
                      📋 Task Checklist Guide
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      📄 Document Requirements
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      ⏰ Timeline and Deadlines
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      💰 Financial Account Closure
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      🏛️ Government Notifications
                    </Button>
                  </CardContent>
                </Card>

                {/* Community */}
                <Card className="compassionate-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <Users className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold text-foreground">Community Support</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Connect with others who understand what you're going through.
                    </p>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full">
                        Join Support Group
                      </Button>
                      <Button variant="outline" size="sm" className="w-full">
                        Browse Forums
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Emergency */}
                <Card className="compassionate-shadow border-red-200">
                  <CardHeader>
                    <h3 className="text-lg font-semibold text-red-700">Emergency Support</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      If you're experiencing a crisis or need immediate assistance, please contact:
                    </p>
                    <div className="space-y-2">
                      <Button variant="destructive" size="sm" className="w-full">
                        Emergency Hotline
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        Available 24/7 for urgent matters
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}