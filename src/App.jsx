import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import ContactForm from './components/ContactForm';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <ContactForm />
      </main>
      <footer className="site-footer">
        <div className="container text-center">
          <p>© 2026 Pulse Analytics. Built with React &amp; Framer Motion.</p>
        </div>
      </footer>
    </>
  );
}
