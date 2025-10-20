import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Finstart</h3>
            <p className="text-primary-foreground/80 text-sm">
              Snel en betrouwbaar geld lenen sinds 2005. Uw financiële partner in onverwachte situaties.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Producten</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/minilening" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Minilening
                </Link>
              </li>
              <li>
                <Link to="/persoonlijke-lening" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Persoonlijke Lening
                </Link>
              </li>
              <li>
                <Link to="/doorlopend-krediet" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Doorlopend Krediet
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold mb-4">Informatie</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Over ons
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Voorwaarden
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Phone size={16} />
                <span>088 - 123 4567</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Mail size={16} />
                <span>info@finstart.nl</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="text-center text-sm text-primary-foreground/70">
            <p>© {currentYear} Finstart. Alle rechten voorbehouden.</p>
            <p className="mt-2">
              Let op: Geld lenen kost geld. Leen daarom nooit meer dan nodig en niet voor langere tijd dan noodzakelijk.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
