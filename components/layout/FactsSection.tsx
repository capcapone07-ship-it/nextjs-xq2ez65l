const facts = [
  {
    emoji: '📚',
    tag: 'Citit',
    title: 'Știai că...?',
    text: 'Doar 6 minute de citit pe zi pot reduce nivelul de stres cu până la 68%, mai mult decât o plimbare sau muzica relaxantă.',
  },
  {
    emoji: '🏃',
    tag: 'Sport',
    title: 'Știai că...?',
    text: '20 de minute de mișcare zilnică cresc semnificativ concentrarea și memoria, chiar și atunci când e doar mers alert.',
  },
  {
    emoji: '💧',
    tag: 'Sănătate',
    title: 'Știai că...?',
    text: 'Creierul uman e format din aproximativ 75% apă — o deshidratare de doar 2% îți poate afecta atenția și starea de spirit.',
  },
  {
    emoji: '🤝',
    tag: 'Grijă față de ceilalți',
    title: 'Știai că...?',
    text: 'Un singur gest mic de ajutor oferit cuiva poate crește nivelul de fericire al ambelor persoane pentru ore întregi.',
  },
  {
    emoji: '🌙',
    tag: 'Somn',
    title: 'Știai că...?',
    text: '7-9 ore de somn pe noapte îmbunătățesc capacitatea de organizare și productivitatea zilei următoare cu până la 30%.',
  },
];

export default function FactsSection() {
  return (
    <section className="px-4 py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold mb-2">
            Mai mult decât taskuri
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-md mx-auto">
            O organizare bună începe cu grijă față de tine și de cei din jur.
          </p>
        </div>

        <div className="space-y-4">
          {facts.map((fact, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md p-6 flex items-start gap-4 transition-shadow"
            >
              <div className="w-12 h-12 shrink-0 rounded-xl bg-gray-50 dark:bg-gray-700 flex items-center justify-center text-2xl">
                {fact.emoji}
              </div>
              <div>
                <span className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                  {fact.tag}
                </span>
                <h3 className="font-semibold mt-1 mb-1">{fact.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {fact.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
