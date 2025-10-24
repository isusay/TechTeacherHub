import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExpertiseCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  technologies: string[];
}

export default function ExpertiseCard({ icon: Icon, title, description, technologies }: ExpertiseCardProps) {
  return (
    <Card className="p-8 hover-elevate transition-all duration-300" data-testid={`card-expertise-${title.toLowerCase()}`}>
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        
        <h3 className="text-2xl font-semibold">{title}</h3>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 justify-center pt-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" data-testid={`badge-tech-${tech}`}>
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
