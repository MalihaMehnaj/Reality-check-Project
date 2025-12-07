export default function HowItWorks() {
  const steps = [
    { num: 1, icon: 'Upload', title: 'Upload Media', desc: 'Upload any video or audio file for verification' },
    { num: 2, icon: 'AI', title: 'AI Deep Analysis', desc: 'Our AI analyzes at a microscopic level:\n• Lighting & Shadow Physics\n• Facial Muscle & Micro-Expressions\n• Motion Flow Consistency\n• Lip-Sync vs Audio Matching\n• Voice Timbre & Frequency' },
    { num: 3, icon: 'Score', title: 'Authenticity Score', desc: 'A confidence score showing how real or fake the media might be', badge: ['84% Authentic', '27% Likely Fake'] },
    { num: 4, icon: 'Expert', title: 'Expert Verification', desc: 'If the AI score is uncertain, a trained analyst reviews to confirm the result' },
    { num: 5, icon: 'Learn', title: 'Continuous Learning', desc: 'Human feedback trains the model, making it smarter over time' },
  ];

  return (
    <section className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
          How Reality Check Works
        </h2>
        <p className="text-center text-gray-400 mb-16">
          A transparent, scientific approach to detecting synthetic media
        </p>

        <div className="grid md:grid-cols-5 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-card hover:bg-card/80 transition">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 flex items-center justify-center text-xl font-bold">
                {s.num}
              </div>
              <div className="mt-6 text-4xl">{s.icon}</div>
              <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-300 whitespace-pre-line">{s.desc}</p>
              {s.badge && (
                <div className="mt-4 flex flex-col gap-1">
                  {s.badge.map((b) => (
                    <span key={b} className={`px-3 py-1 rounded-full text-xs ${b.includes('Authentic') ? 'bg-green-600/30 text-green-300' : 'bg-red-600/30 text-red-300'}`}>
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}