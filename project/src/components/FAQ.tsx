import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Cât durează o instalare completă de lumini ambientale?',
    answer: 'În medie 3–5 ore, în funcție de modelul mașinii.',
  },
  {
    question: 'Oferiți garanție pentru lucrări?',
    answer: 'Da, toate lucrările beneficiază de garanție scrisă.',
  },
  {
    question: 'Pot adăuga plafon înstelat pe orice mașină?',
    answer: 'Da, sistemul este compatibil cu majoritatea modelelor.',
  },
  {
    question: 'Unde se află service-ul?',
    answer: 'Suntem în București–Otopeni, ușor accesibil din zona de nord.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-neutral-900 py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Întrebări Frecvente
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-neutral-800 border border-neutral-700 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-neutral-750 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-neutral-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 text-neutral-300 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
