import ProjectCard from "./ProjectCard";
import roboticArm from '@assets/generated_images/Robotic_arm_project_showcase_c8efa797.png';
import iotSensors from '@assets/generated_images/IoT_sensor_network_project_64002141.png';
import plcControl from '@assets/generated_images/PLC_control_system_project_fa68c1e9.png';
import microcontroller from '@assets/generated_images/Microcontroller_programming_project_showcase_1807671b.png';
import autonomousRobot from '@assets/generated_images/Autonomous_robot_project_53b4a373.png';
import smartHome from '@assets/generated_images/Smart_home_IoT_dashboard_f7fae561.png';

export default function ProjectsSection() {
  const projects = [
    {
      image: roboticArm,
      title: "6-DOF Robotic Arm",
      description: "Precision robotic arm with inverse kinematics control system for pick-and-place operations. Features custom servo driver and intuitive control interface.",
      technologies: ["Arduino", "Servo Motors", "Inverse Kinematics", "Custom PCB"]
    },
    {
      image: iotSensors,
      title: "IoT Environmental Monitoring",
      description: "Distributed sensor network for real-time environmental data collection. Cloud-connected system with mobile app integration and data analytics.",
      technologies: ["ESP32", "MQTT", "Cloud IoT", "Sensor Fusion"]
    },
    {
      image: plcControl,
      title: "Industrial Conveyor System",
      description: "Automated conveyor control system with object detection and sorting capabilities. Integrated HMI for operator interface and diagnostics.",
      technologies: ["Siemens PLC", "Ladder Logic", "HMI", "Sensors"]
    },
    {
      image: microcontroller,
      title: "Smart Farming Solution",
      description: "Comprehensive agricultural automation system with soil monitoring, automated irrigation, and climate control. Features remote monitoring and data analytics for optimal crop management.",
      technologies: ["ESP32", "Soil Sensors", "Automated Irrigation", "Cloud Analytics"]
    },
    {
      image: autonomousRobot,
      title: "Line Following Robot",
      description: "Autonomous mobile robot with PID control and obstacle avoidance. Educational platform for teaching control systems and sensor integration.",
      technologies: ["Arduino", "IR Sensors", "PID Control", "Motor Driver"]
    },
    {
      image: smartHome,
      title: "Smart Home Automation",
      description: "Complete home automation solution with voice control, mobile app, and web dashboard. Integrated lighting, climate, and security systems.",
      technologies: ["ESP8266", "Node-RED", "MQTT", "REST API"]
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing innovative solutions across robotics, IoT, and industrial automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
