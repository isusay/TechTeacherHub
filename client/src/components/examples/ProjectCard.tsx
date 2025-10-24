import ProjectCard from '../ProjectCard';
import projectImage from '@assets/generated_images/Robotic_arm_project_showcase_c8efa797.png';

export default function ProjectCardExample() {
  return (
    <ProjectCard
      image={projectImage}
      title="Robotic Arm Control"
      description="6-DOF robotic arm with precision servo control and inverse kinematics"
      technologies={['Arduino', 'Servo Motors', 'Kinematics']}
    />
  );
}
