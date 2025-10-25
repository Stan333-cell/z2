import { MessageSquare, Wrench, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Consultanță & Diagnoză',
    description: 'Discutăm proiectul și evaluăm nevoile mașinii tale.',
  },
  {
    icon: Wrench,
    title: 'Instalare & Personalizare',
    description: 'Executăm lucrarea cu precizie și materiale premium.',
  },
  {
    icon: CheckCircle2,
    title: 'Predare & Garanție',
    description: 'Primești mașina ta, perfect finisată, cu garanție completă.',
  },
];

export default function Process() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Cum Lucrăm
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-neutral-900 border-2 border-neutral-700 rounded-full flex items-center justify-center">
                  <step.icon className="w-10 h-10 text-neutral-400" />
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-neutral-800" />
                )}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3">
                {step.title}
              </h3>

              <p className="text-neutral-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-xl text-neutral-500 italic">
          Fiecare proiect este tratat ca o operă de artă.
        </p>
      </div>
    </section>
  );
}
