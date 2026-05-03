import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo */}
          <div>
            <Link href="/" className="font-cormorant text-3xl font-light tracking-[0.3em] text-[#f0ede8] hover:text-[#c8b49a] transition-colors">
              ESSANTIALS
            </Link>
            <p className="text-[#555] text-sm leading-relaxed mt-4 font-inter">
              Streetwear élégant.<br />
              Commandez via Instagram ou Snapchat.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[10px] tracking-[0.35em] text-[#c8b49a] mb-6 font-inter">
              NAVIGATION
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Catalogue", href: "/catalogue/s-shirt" },
                { label: "Collections", href: "/collections/2025" },
                { label: "Tous les produits", href: "/products" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#555] hover:text-[#f0ede8] transition-colors font-inter"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[10px] tracking-[0.35em] text-[#c8b49a] mb-6 font-inter">
              COMMANDER
            </h3>
            <p className="text-sm text-[#555] mb-5 font-inter leading-relaxed">
              Pour passer commande, contactez-nous directement :
            </p>
            <div className="space-y-3">
              <a
                href="https://instagram.com/essantials"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-[#f0ede8] hover:text-[#c8b49a] transition-colors font-inter"
              >
                Instagram: @essantials
              </a>
              <p className="text-sm text-[#f0ede8] font-inter">
                Snapchat: @essantials
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1a1a1a] mt-12 pt-8 text-center">
          <p className="text-[#333] text-[10px] tracking-[0.3em] font-inter">
            © 2025 ESSANTIALS — TOUS DROITS RÉSERVÉS
          </p>
        </div>
      </div>
    </footer>
  );
}
