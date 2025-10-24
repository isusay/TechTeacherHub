import { Card } from "@/components/ui/card";
import { GraduationCap, Lightbulb, Users } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Educator",
      description: "Passionate about teaching and mentoring the next generation of electronics engineers"
    },
    {
      icon: Lightbulb,
      title: "Innovator",
      description: "Constantly exploring new technologies and pushing the boundaries of what's possible"
    },
    {
      icon: Users,
      title: "Collaborator",
      description: "Working with students and professionals to bring innovative projects to life"
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Combining technical expertise with a passion for education
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              As an electronics teacher and expert, I specialize in bridging the gap between 
              theoretical knowledge and practical application. My work spans across microcontroller 
              programming, IoT system design, industrial automation with PLCs, and cutting-edge robotics.
            </p>
            
            <p className="text-lg leading-relaxed text-muted-foreground">
              With years of hands-on experience in both educational and industrial settings, 
              I've developed a comprehensive understanding of embedded systems, automation technologies, 
              and intelligent control systems. My mission is to empower students and professionals 
              with the skills needed to excel in today's rapidly evolving technological landscape.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              I believe in learning by doing, which is why my teaching approach emphasizes 
              project-based learning and real-world applications. From simple LED circuits to 
              complex automated systems, every project is an opportunity to innovate and learn.
            </p>
          </div>

          <div className="space-y-4">
            {highlights.map((item) => (
              <Card key={item.title} className="p-6" data-testid={`card-highlight-${item.title.toLowerCase()}`}>
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
