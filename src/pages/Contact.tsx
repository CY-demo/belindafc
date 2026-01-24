import { useState } from "react";
import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Message sent",
      description: "Thank you for your inquiry. I'll get back to you soon.",
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <MainLayout>
      <div className="max-w-xl animate-fade-in">
        <h1 className="artwork-title text-5xl mb-8">Say Hello</h1>
        
        <p className="text-muted-foreground mb-8 text-lg">
          I'd love to hear from you. Whether you're interested in a piece, 
          have a commission inquiry, or just want to say hello.
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base">Name</Label>
            <Input
              id="name"
              name="name"
              required
              className="rounded-lg border-border bg-background py-6"
              placeholder="Your name"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-base">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              className="rounded-lg border-border bg-background py-6"
              placeholder="your@email.com"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message" className="text-base">Message</Label>
            <Textarea
              id="message"
              name="message"
              required
              rows={5}
              className="rounded-lg border-border bg-background resize-none"
              placeholder="Your message..."
            />
          </div>
          
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="rounded-full px-8 py-6 text-base"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </MainLayout>
  );
};

export default Contact;
