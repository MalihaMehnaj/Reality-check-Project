import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function SignUp() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-dark flex items-center justify-center p-6">
        <div className="max-w-md w-full space-y-6">
          <h2 className="text-3xl font-bold text-center gradient-text">Create Your-efficient Account</h2>
          <form className="space-y-4">
            <input placeholder="Email" className="w-full px-4 py-3 rounded-lg bg-card border border-gray-700 focus:border-cyan-400 outline-none" />
            <input type="password" placeholder="Password" className="w-full px-4 py-3 rounded-lg bg-card border border-gray-700 focus:border-cyan-400 outline-none" />
            <button className="w-full py-3 rounded-full bg-gradient-to-r from-cyan-400 to-purple-600 text-white font-medium">
              Sign Up
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}