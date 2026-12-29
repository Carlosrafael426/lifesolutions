import { Footer } from './components/Footer';
import { Kicker } from './components/Kicker';
import { Navbar } from './components/Navbar';
import { NeuralBackground } from './components/NeuralBackground';
import { ProductsBrowser } from './components/ProductsBrowser';
import { WhatsappIcon } from './components/SocialIcons';
import { PRODUCTS_HREF, whatsappUrl } from './data/content';
import { PRODUCTS_PAGE } from './data/products';

/** Página /produtos/. (overflow-x-clip, e não hidden: com hidden a lista lateral não fica fixa.) */
export function ProductsPage() {
  const p = PRODUCTS_PAGE;
  return (
    <div className="relative min-h-screen overflow-x-clip text-text">
      <NeuralBackground />
      <div className="relative z-10">
        <Navbar current={PRODUCTS_HREF} />
        <main className="bg-[#01070d]/70">
          <header className="container-ls pt-28 pb-8 lg:pt-36 lg:pb-12">
            <Kicker>{p.kicker}</Kicker>
            <h1 className="mt-3 max-w-[760px] text-[clamp(2rem,4.2vw,3.1rem)] font-semibold leading-[1.12]">
              {p.title} <span className="text-cyan">{p.highlight}</span>
            </h1>
            <p className="mt-4 max-w-[640px] text-[15px] leading-[1.7] text-text-2">{p.text}</p>
          </header>

          <ProductsBrowser />

          <section aria-labelledby="sob-encomenda" className="container-ls py-16 lg:py-20">
            <div className="glass-card flex flex-col items-start gap-6 rounded-2xl p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 id="sob-encomenda" className="text-[22px] font-semibold sm:text-[26px]">
                  {p.custom.title}
                </h2>
                <p className="mt-2 max-w-[600px] text-[14px] leading-[1.7] text-text-2">{p.custom.text}</p>
              </div>
              <a
                href={whatsappUrl(p.custom.message)}
                target="_blank"
                rel="noopener"
                className="btn-outline inline-flex h-[50px] shrink-0 items-center gap-3 rounded-full px-7 text-[14px] font-semibold"
              >
                <WhatsappIcon className="h-7 w-7 shrink-0" />
                {p.custom.cta}
              </a>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default ProductsPage;
