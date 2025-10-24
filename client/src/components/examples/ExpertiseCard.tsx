import ExpertiseCard from '../ExpertiseCard';
import { Cpu } from 'lucide-react';

export default function ExpertiseCardExample() {
  return (
    <ExpertiseCard
      icon={Cpu}
      title="Microcontrollers"
      description="Expert in embedded systems programming and hardware interfacing with various microcontroller platforms."
      technologies={['Arduino', 'ESP32', 'STM32', 'PIC']}
    />
  );
}
