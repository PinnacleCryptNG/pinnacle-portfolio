import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ContentShowcase from "@/components/ContentShowcase";
import EventShowcase from "@/components/EventShowcase";
import ProductShowcase from "@/components/ProductShowcase";
import Journey from "@/components/Journey";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      
      <ContentShowcase />
      <EventShowcase />
      <ProductShowcase />
      <Journey />
      <About />

      <footer id="contact" className="py-24 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <h2 className="text-2xl font-serif mb-6 italic">PINNACLE</h2>
            <p className="text-sm text-foreground/40 leading-relaxed uppercase tracking-widest">
              Content · Community · Products
              <br />
              Kaduna, Nigeria
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.3em] font-mono text-foreground/40 uppercase mb-2">Connect</span>
            <a href="https://x.com/PinnacleCrypt" target="_blank" className="text-sm tracking-widest hover:text-accent transition-colors">X / TWITTER</a>
            <a href="https://t.me/pinnaclecrypt" target="_blank" className="text-sm tracking-widest hover:text-accent transition-colors">TELEGRAM</a>
            <a href="https://github.com/pinnaclecrypt" target="_blank" className="text-sm tracking-widest hover:text-accent transition-colors">GITHUB</a>
            <a href="mailto:hello@pinnacle.build" className="text-sm tracking-widest hover:text-accent transition-colors">EMAIL</a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] tracking-[0.2em] font-mono text-foreground/20 uppercase">
            © 2026 PINNACLE. ALL RIGHTS RESERVED.
          </p>
          <p className="text-[9px] tracking-[0.2em] font-mono text-foreground/20 uppercase">
            BUILT WITH VIBECODING · SHIPPED TO VERCEL
          </p>
        </div>
      </footer>
    </main>
  );
}
