import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: 'Serviciu impecabil! Instalația de lumini ambientale e perfectă!',
    name: 'Andrei M.',
    location: 'Otopeni',
  },
  {
    quote: 'Cei mai profesioniști din București. Mașina sună incredibil după upgrade-ul sistemului audio.',
    name: 'Maria P.',
    location: 'București',
  },
  {
    quote: 'Plafon înstelat montat perfect, arată ca în mașinile de lux. Recomand cu încredere!',
    name: 'Alexandru D.',
    location: 'Voluntari',
  },
];

export default function Testimonials() {
  return (
    <section id="testimoniale" className="bg-neutral-900 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Clienții noștri, cea mai bună carte de vizită.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-neutral-800 border border-neutral-700 rounded-lg p-8 hover:border-neutral-600 transition-colors"
            >
              <div className="flex space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-neutral-500 text-neutral-500" />
                ))}
              </div>

              <p className="text-neutral-300 text-lg mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              <div>
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-neutral-500 text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
