// import Footer from '@/components/layout/Footer';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import Preloader from '@/components/layout/Preloader';
// import Preloader from '@/components/layout/Preloader';
import CraftStory from '@/components/sections/CraftStory';
import Gallery from '@/components/sections/Gallery';
import Hero from '@/components/sections/Hero';
import Menu from '@/components/sections/Menu';
import Offers from '@/components/sections/Offers';
import Showcase from '@/components/sections/Showcase';
import Story from '@/components/sections/Story';
import Testimonials from '@/components/sections/Testimonials';

export default function HomePage() {
  return (
    <>
      <Preloader></Preloader>
      <Navbar />
      <main>
        <Hero />
        <CraftStory />
        <Menu />
        <Showcase />
        <Story />
        <Gallery />
        <Offers />
        <Testimonials />
      </main>
      <Footer></Footer>
    </>
  );
}
