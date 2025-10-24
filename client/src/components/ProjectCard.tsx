import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  technologies: string[];
}

export default function ProjectCard({ image, title, description, technologies }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group" data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      
      <div className="p-6 space-y-4">
        <h3 className="text-xl font-semibold">{title}</h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 pt-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" data-testid={`badge-project-tech-${tech}`}>
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
