import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from '@assets/generated_images/Electronics_workbench_hero_background_065e1151.png';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Electronics Expert
        </h1>
        <p className="text-xl md:text-2xl mb-4 text-white/90 font-medium">
          Teacher & Innovator
        </p>
        <p className="text-lg md:text-xl mb-8 text-white/80 max-w-2xl mx-auto">
          Specializing in Microcontrollers, IoT Systems, PLC Programming, and Robotics
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Button 
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
            onClick={() => scrollToSection('expertise')}
            data-testid="button-view-expertise"
          >
            View Expertise
          </Button>
          <Button 
            size="lg"
            variant="outline"
            className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20"
            onClick={() => scrollToSection('contact')}
            data-testid="button-contact"
          >
            Get in Touch
          </Button>
        </div>

        <button 
          onClick={() => scrollToSection('expertise')}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce"
          aria-label="Scroll down"
          data-testid="button-scroll-down"
        >
          <ArrowDown className="w-8 h-8 text-white/70" />
        </button>
      </div>
    </section>
  );
}
