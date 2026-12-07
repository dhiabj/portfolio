import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import EmailSection from './components/EmailSection';
import Footer from './components/Footer';
import { SITE_URL, SITE_DESCRIPTION, SOCIAL_LINKS } from '@/lib/siteConfig';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Dhia Bejaoui',
  url: SITE_URL,
  image: `${SITE_URL}/images/og.png`,
  jobTitle: 'Fullstack & Systems Engineer',
  description: SITE_DESCRIPTION,
  sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <main className="overflow-x-clip">
        <HeroSection />
        <ProjectsSection />
        <ServicesSection />
        <AboutSection />
        <EmailSection />
      </main>
      <Footer />
    </>
  );
}
