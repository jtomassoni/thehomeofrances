import Image from 'next/image';
import Link from 'next/link';
import { siteContent } from '@/content/siteContent';

export default function Home() {
  const { home } = siteContent;

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center" aria-label="Hero section">
        <div className="absolute inset-0 z-0">
          <Image
            src={home.hero.image}
            alt="Community meal"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative z-10 container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            {home.hero.title}
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            {home.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* When & Where */}
            <div className="card text-center">
              <h2 className="text-2xl font-semibold mb-4 text-primary">
                {home.quickInfo.whenWhere.title}
              </h2>
              <p className="text-foreground-light mb-6 leading-relaxed">
                {home.quickInfo.whenWhere.description}
              </p>
              <Link
                href="/visit-contact"
                className="btn inline-block"
              >
                Learn More
              </Link>
            </div>

            {/* Volunteer */}
            <div className="card text-center">
              <h2 className="text-2xl font-semibold mb-4 text-primary">
                {home.quickInfo.volunteer.title}
              </h2>
              <p className="text-foreground-light mb-6 leading-relaxed">
                {home.quickInfo.volunteer.description}
              </p>
              <Link
                href="/volunteer"
                className="btn inline-block"
              >
                Get Involved
              </Link>
            </div>

            {/* Partnerships */}
            <div className="card text-center">
              <h2 className="text-2xl font-semibold mb-4 text-primary">
                {home.quickInfo.partnerships.title}
              </h2>
              <p className="text-foreground-light mb-6 leading-relaxed">
                {home.quickInfo.partnerships.description}
              </p>
              <Link
                href="/work-partnerships"
                className="btn inline-block"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="section-padding bg-background-light">
        <div className="container-custom max-w-3xl">
          <div className="prose prose-lg mx-auto">
            <h2 className="text-3xl font-semibold mb-6 text-center text-foreground">
              Welcome to Our Community
            </h2>
            <p className="text-lg leading-relaxed text-foreground-light mb-4">
              At The Home of Frances, we believe that everyone deserves a warm meal, a kind word, and a place to belong. 
              We serve our neighbors in Laurel, Maryland with dignity, respect, and love.
            </p>
            <p className="text-lg leading-relaxed text-foreground-light mb-4">
              Whether you're looking for a meal, want to volunteer, or are interested in partnering with us, 
              you're welcome here. We're all neighbors, and we're all in this together.
            </p>
            <div className="text-center mt-8">
              <Link href="/our-story" className="btn">
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
