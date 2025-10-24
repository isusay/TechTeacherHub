import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, BookOpen, Award } from "lucide-react";

export default function TeachingSection() {
  const courses = [
    {
      title: "Microcontroller Fundamentals",
      level: "Beginner",
      duration: "8 Weeks",
      students: "25+ Students",
      description: "Learn the basics of microcontroller programming with Arduino. Hands-on projects including LED control, sensors, and serial communication.",
      topics: ["Arduino Basics", "Digital I/O", "Analog Sensors", "Serial Communication", "Project Building"],
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400"
    },
    {
      title: "IoT System Design",
      level: "Intermediate",
      duration: "10 Weeks",
      students: "20+ Students",
      description: "Build complete IoT solutions from sensor networks to cloud integration. Learn MQTT, WiFi protocols, and data visualization.",
      topics: ["ESP32/ESP8266", "MQTT Protocol", "Cloud Integration", "Mobile Apps", "Real-time Data"],
      color: "bg-green-500/10 text-green-600 dark:text-green-400"
    },
    {
      title: "PLC Programming & Automation",
      level: "Intermediate",
      duration: "12 Weeks",
      students: "15+ Students",
      description: "Master industrial automation with PLCs. Learn ladder logic, HMI design, and process control for real-world applications.",
      topics: ["Ladder Logic", "Siemens TIA Portal", "HMI Design", "SCADA Systems", "Industrial Networks"],
      color: "bg-orange-500/10 text-orange-600 dark:text-orange-400"
    },
    {
      title: "Robotics & Autonomous Systems",
      level: "Advanced",
      duration: "12 Weeks",
      students: "18+ Students",
      description: "Design and build autonomous robots. Cover kinematics, path planning, sensor fusion, and intelligent control algorithms.",
      topics: ["Robot Kinematics", "Path Planning", "Computer Vision", "Sensor Fusion", "ROS Basics"],
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400"
    }
  ];

  return (
    <section id="teaching" className="py-20 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Courses & Teaching</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Empowering students with practical skills through hands-on, project-based learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {courses.map((course) => (
            <Card key={course.title} className="p-6 hover-elevate transition-all duration-300" data-testid={`card-course-${course.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">{course.title}</h3>
                    <Badge variant="secondary" className={course.color}>
                      {course.level}
                    </Badge>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  {course.description}
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{course.students}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Topics Covered:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic) => (
                      <Badge key={topic} variant="outline" data-testid={`badge-topic-${topic}`}>
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full mt-4" variant="outline" data-testid={`button-enroll-${course.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  Learn More
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-primary/5">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">500+</h3>
              <p className="text-muted-foreground">Students Trained</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">15+</h3>
              <p className="text-muted-foreground">Courses Taught</p>
            </div>
            <div>
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">98%</h3>
              <p className="text-muted-foreground">Student Satisfaction</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
