import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/ToastContainer';
import { Home } from './pages/Home';
import { useToast } from './hooks/useToast';

export default function App() {
  const { toasts, addToast, removeToast } = useToast();

  return (
    <div
      className="min-h-screen font-body"
      style={{ background: '#070710', color: '#e4e4e7' }}
    >
      <Background />

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <Home onToast={addToast} />
        <Footer />
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
