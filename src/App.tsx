import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickFacts } from './components/QuickFacts';
import { Features } from './components/Features';
import { Experience } from './components/Experience';
import { Download } from './components/Download';
import { Install } from './components/Install';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { useLatestRelease } from './lib/useLatestRelease';

export default function App() {
  const { state, retry } = useLatestRelease();

  return (
    <>
      <a className="skip-link" href="#main">
        Bỏ qua điều hướng
      </a>
      <Header />
      <main id="main">
        <Hero state={state} />
        <QuickFacts />
        <Features />
        <Experience />
        <Download state={state} retry={retry} />
        <Install />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
