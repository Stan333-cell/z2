import { MessageCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative bg-neutral-950 py-24 overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neutral-600/30 blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Vrei să-ți transformi mașina?
        </h2>

        <p className="text-xl text-neutral-400 mb-10">
          Suntem la un mesaj distanță.
        </p>

        <a
          href="https://wa.me/40733562810"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-3 px-10 py-5 bg-green-600 hover:bg-green-500 text-white text-lg font-semibold rounded-md transition-all shadow-lg hover:shadow-green-600/50"
        >
          <MessageCircle size={24} />
          <span>Contactează-ne pe WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
