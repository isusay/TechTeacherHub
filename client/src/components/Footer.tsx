export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-muted/30 border-t py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 font-mono">
              <span className="text-primary">&lt;</span>
              Electronics Expert
              <span className="text-primary">/&gt;</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Empowering the next generation through innovative electronics education and cutting-edge automation solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {['expertise', 'about', 'skills', 'teaching', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors capitalize"
                  data-testid={`footer-link-${section}`}
                >
                  {section}
                </button>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Specializations</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Microcontrollers</li>
              <li>IoT Systems</li>
              <li>PLC Programming</li>
              <li>Robotics</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {currentYear} Electronics Expert. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
