/* Contact sits at the foot of every page, followed by the copyright line. */
import Contact from './Contact';
import Footer from './Footer';

export default function SiteFooter({ children }: { children?: React.ReactNode }) {
  return (
    <section className="ct-full" id="contact" aria-label="Contact">
      <div className="wrap">
        <Contact />
        {children}
        <Footer />
      </div>
    </section>
  );
}
