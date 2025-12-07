import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Scan() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setTimeout(() => {
      setResult({
        score: Math.random() > 0.5 ? 84 : 27,
        authentic: Math.random() > 0.5,
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-dark flex items-center justify-center p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-6">
          <input
            type="file"
            accept="video/*,audio/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-gradient-to-r file:from-cyan-400 file:to-purple-600 file:text-white"
          />
          <button
            type="submit"
            disabled={!file || loading}
            className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 text-white font-medium disabled:opacity-50"
          >
            {loading ? 'Analyzing…' : 'Start Scan'}
          </button>

          {result && (
            <div className="mt-8 p-6 rounded-xl bg-card text-center">
              <p className="text-3xl font-bold">{result.score}%</p>
              <p className={result.authentic ? 'text-green-400' : 'text-red-400'}>
                {result.authentic ? 'Likely Authentic' : 'Likely Fake'}
              </p>
            </div>
          )}
        </form>
      </div>
      <Footer />
    </>
  );
}