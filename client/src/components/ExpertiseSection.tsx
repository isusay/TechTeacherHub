import ExpertiseCard from "./ExpertiseCard";
import { Cpu, Wifi, Settings, Bot } from "lucide-react";

export default function ExpertiseSection() {
  const expertiseAreas = [
    {
      icon: Cpu,
      title: "Microcontrollers",
      description: "Expert in embedded systems programming and hardware interfacing with various microcontroller platforms. Specialized in real-time applications and sensor integration.",
      technologies: ["Arduino", "ESP32", "STM32", "PIC", "AVR"]
    },
    {
      icon: Wifi,
      title: "IoT Systems",
      description: "Design and implement Internet of Things solutions for smart automation. Experience in cloud connectivity, sensor networks, and data visualization.",
      technologies: ["MQTT", "WiFi", "LoRa", "Cloud Integration", "Node-RED"]
    },
    {
      icon: Settings,
      title: "PLC Programming",
      description: "Industrial automation expertise with programmable logic controllers. Skilled in ladder logic, HMI design, and process control systems.",
      technologies: ["Siemens", "Allen-Bradley", "Ladder Logic", "SCADA", "HMI"]
    },
    {
      icon: Bot,
      title: "Robotics",
      description: "Building autonomous and semi-autonomous robotic systems. Focus on mobile robots, manipulators, and intelligent control algorithms.",
      technologies: ["ROS", "Servo Control", "Path Planning", "Computer Vision", "Sensors"]
    }
  ];

  return (
    <section id="expertise" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Areas of Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive knowledge across multiple domains of electronics and automation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertiseAreas.map((area) => (
            <ExpertiseCard key={area.title} {...area} />
          ))}
        </div>
      </div>
    </section>
  );
}
