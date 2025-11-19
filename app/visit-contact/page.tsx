import { siteContent } from '@/content/siteContent';

export default function VisitContact() {
  const { visitContact, contact } = siteContent;
  const emailHref = `mailto:${contact.email}?subject=Contact%20The%20Home%20of%20Frances`;

  return (
    <>
      {/* Page Header */}
      <section className="section-padding bg-background-light border-b border-gray-200" aria-label="Page header">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
            {visitContact.title}
          </h1>
        </div>
      </section>

      {/* Address & Location */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          <div className="card max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-4 text-foreground">
              {visitContact.address.title}
            </h2>
            <div className="text-lg leading-relaxed text-foreground-light mb-4 whitespace-pre-line">
              {visitContact.address.location}
            </div>
            <p className="text-foreground-light italic">
              {visitContact.address.note}
            </p>
          </div>
        </div>
      </section>

      {/* Meal Hours */}
      <section className="section-padding bg-background-light">
        <div className="container-custom max-w-4xl">
          <div className="card max-w-2xl mx-auto">
            <h2 className="text-3xl font-semibold mb-4 text-foreground">
              {visitContact.mealHours.title}
            </h2>
            <p className="text-lg leading-relaxed text-foreground-light">
              {visitContact.mealHours.content}
            </p>
            <div className="mt-6">
              <a
                href={emailHref}
                className="btn inline-block"
              >
                Contact Us for Meal Times
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* For Neighbors */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom max-w-4xl">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-4">
              {visitContact.forNeighbors.title}
            </h2>
            <p className="text-xl leading-relaxed mb-6">
              {visitContact.forNeighbors.content}
            </p>
            <a
              href={emailHref}
              className="btn bg-white text-primary hover:bg-background-light inline-block"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* For Volunteers */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-4 text-foreground">
              {visitContact.forVolunteers.title}
            </h2>
            <p className="text-lg leading-relaxed text-foreground-light mb-6">
              {visitContact.forVolunteers.content}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/volunteer"
                className="btn inline-block"
              >
                Learn About Volunteering
              </a>
              <a
                href={emailHref}
                className="btn bg-accent text-white hover:bg-accent-light inline-block"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="section-padding bg-background-light">
        <div className="container-custom max-w-4xl">
          <div className="card">
            <h2 className="text-2xl font-semibold mb-4 text-foreground">
              Find Us
            </h2>
            <p className="text-foreground-light mb-4">
              A map will be added here. For now, please contact us for directions.
            </p>
            {/* TODO: Add embedded map or map component here */}
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <p className="text-foreground-light">Map placeholder</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

