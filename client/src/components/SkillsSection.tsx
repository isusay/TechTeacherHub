import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function SkillsSection() {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["C/C++", "Python", "JavaScript", "Ladder Logic", "Assembly"]
    },
    {
      category: "Platforms & Boards",
      skills: ["Arduino", "ESP32", "Raspberry Pi", "STM32", "NodeMCU", "PIC"]
    },
    {
      category: "Communication Protocols",
      skills: ["I2C", "SPI", "UART", "MQTT", "Modbus", "CAN Bus"]
    },
    {
      category: "Tools & Software",
      skills: ["KiCad", "Multisim", "TIA Portal", "VS Code", "PlatformIO", "Git"]
    },
    {
      category: "Hardware Skills",
      skills: ["PCB Design", "Soldering", "Circuit Analysis", "Signal Processing", "Power Electronics"]
    },
    {
      category: "Industrial Automation",
      skills: ["SCADA", "HMI Design", "Process Control", "Motor Control", "Sensor Networks"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for modern electronics and automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.category} className="p-6" data-testid={`card-skill-${category.category.toLowerCase().replace(/\s+/g, '-')}`}>
              <h3 className="text-lg font-semibold mb-4 text-primary">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" data-testid={`badge-skill-${skill}`}>
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
