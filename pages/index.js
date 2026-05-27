import Head from 'next/head';
import Navbar from '../src/components/Navbar';
import Hero from '../src/components/Hero';
import Stats from '../src/components/Stats';
import About from '../src/components/About';
import Skills from '../src/components/Skills';
import Services from '../src/components/Services';
import Projects from '../src/components/Projects';
import Testimonials from '../src/components/Testimonials';
import Contact from '../src/components/Contact';
import Footer from '../src/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Frontend Developer Portfolio | Build Digital Experiences</title>
        <meta
          name="description"
          content="Professional frontend developer portfolio showcasing modern web design, responsive interfaces, and premium frontend development solutions."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="keywords" content="frontend developer, web design, React, Next.js, Tailwind CSS, portfolio" />
        <link rel="icon" type="image/png" href="/images/favi.png?v=1" />
        <link rel="shortcut icon" type="image/png" href="/images/favi.png?v=1" />
        <link rel="apple-touch-icon" href="/images/favi.png?v=1" />
        
        {/* Open Graph Meta Tags */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Frontend Developer Portfolio | Build Digital Experiences" />
        <meta property="og:description" content="Crafting beautiful, responsive web experiences with modern frontend technologies." />
        <meta property="og:url" content="https://portfolio.example.com" />
        <meta property="og:image" content="/images/favi.png" />
        
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Frontend Developer Portfolio" />
        <meta name="twitter:description" content="Crafting beautiful, responsive web experiences with modern frontend technologies." />
        <meta name="twitter:image" content="/images/favi.png" />
        
        {/* Theme and Branding */}
        <meta name="theme-color" content="#020617" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </Head>

      <div className="min-h-screen bg-primary text-white">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
