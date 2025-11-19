import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background-light mt-auto">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-semibold mb-4">The Home of Frances</h3>
            <p className="text-background-light/90 leading-relaxed">
              Feeding our neighbors in Laurel, Maryland with warm meals, kindness, and hope.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/our-story"
                  className="text-background-light/90 hover:text-background-light transition-colors underline-offset-2 hover:underline"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/volunteer"
                  className="text-background-light/90 hover:text-background-light transition-colors underline-offset-2 hover:underline"
                >
                  Volunteer
                </Link>
              </li>
              <li>
                <Link
                  href="/work-partnerships"
                  className="text-background-light/90 hover:text-background-light transition-colors underline-offset-2 hover:underline"
                >
                  Work & Partnerships
                </Link>
              </li>
              <li>
                <Link
                  href="/visit-contact"
                  className="text-background-light/90 hover:text-background-light transition-colors underline-offset-2 hover:underline"
                >
                  Visit & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <p className="text-background-light/90 leading-relaxed">
              Elizabeth House<br />
              Laurel, MD
            </p>
            <p className="mt-4 text-background-light/90">
              <Link
                href="mailto:contact@example.com"
                className="hover:text-background-light transition-colors underline-offset-2 hover:underline"
              >
                Get in touch
              </Link>
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-background-light/20 text-center text-background-light/80">
          <p>&copy; {new Date().getFullYear()} The Home of Frances. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

