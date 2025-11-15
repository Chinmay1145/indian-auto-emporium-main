
import React from "react";
import { Helmet } from "react-helmet";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});

type ContactFormValues = z.infer<typeof formSchema>;

const Contact = () => {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    toast.success("Message sent successfully! We'll be in touch soon.");
    form.reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Indian Auto Emporium</title>
        <meta name="description" content="Get in touch with Indian Auto Emporium. Inquiry about vehicles, schedule a private viewing, or discuss custom orders." />
      </Helmet>
      
      <Navbar />
      <main>
        <div className="container mx-auto px-4 py-10">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center">
            Get in Touch
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h2 className="font-serif text-2xl font-bold mb-4">
                Contact Information
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-lg mb-2">Head Office</h3>
                  <address className="not-italic text-muted-foreground">
                    <p>123 Luxury Lane, Worli</p>
                    <p>Mumbai, Maharashtra 400018</p>
                    <p className="mt-2">India</p>
                  </address>
                </div>
                
                <div>
                  <h3 className="font-medium text-lg mb-2">Contact Details</h3>
                  <p className="text-muted-foreground">
                    <span className="block">Phone: +91 98765 43210</span>
                    <span className="block">Email: info@indianautoemporium.com</span>
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-lg mb-2">Hours</h3>
                  <p className="text-muted-foreground">
                    <span className="block">Monday - Friday: 10:00 AM - 7:00 PM</span>
                    <span className="block">Saturday: 11:00 AM - 6:00 PM</span>
                    <span className="block">Sunday: By Appointment Only</span>
                  </p>
                </div>
              </div>
              
              <div className="mt-8">
                <h3 className="font-medium text-lg mb-2">Follow Us</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Facebook</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Twitter</a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-2xl font-bold mb-4">
                Send us a Message
              </h2>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="Your phone number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input placeholder="How can we help you?" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please provide details about your inquiry..." 
                            className="min-h-32"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button type="submit">Send Message</Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
};

export default Contact;
