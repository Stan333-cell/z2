import { CheckCircle2 } from 'lucide-react';

const benefits = [
  'Experiență peste 10 ani în personalizări auto.',
  'Echipamente profesionale și materiale premium.',
  'Servicii rapide, precise și garantate.',
  'Consultanță gratuită și suport post-instalare.',
];

export default function WhyChooseUs() {
  return (
    <section id="despre" className="bg-neutral-950 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-neutral-700/20 to-neutral-600/20 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/3972755/pexels-photo-3972755.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Custom car interior"
                className="rounded-lg object-cover h-64 w-full"
              />
              <img
                src="https://images.pexels.com/photos/3972752/pexels-photo-3972752.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Car lights"
                className="rounded-lg object-cover h-64 w-full mt-8"
              />
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              De ce ZOBY CUSTOMS?
            </h2>

            <div className="space-y-6 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start space-x-4">
                  <CheckCircle2 className="text-neutral-500 w-6 h-6 flex-shrink-0 mt-1" />
                  <p className="text-lg text-neutral-300">{benefit}</p>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/40733562810"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-transparent border-2 border-neutral-500 hover:border-white text-white font-medium rounded-md transition-all"
            >
              Programează o consultație
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
