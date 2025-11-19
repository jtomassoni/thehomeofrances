import { siteContent } from '@/content/siteContent';

// Note: This page uses mailto: links for now.
// Later we can integrate Formspree / serverless forms here.

export default function WorkPartnerships() {
  const { workPartnerships } = siteContent;
  const emailHref = `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(workPartnerships.emailSubject)}&body=${encodeURIComponent(workPartnerships.emailBody)}`;

  return (
    <>
      {/* Page Header */}
      <section className="section-padding bg-background-light border-b border-gray-200" aria-label="Page header">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
            {workPartnerships.title}
          </h1>
          <p className="text-xl text-center text-foreground-light max-w-2xl mx-auto">
            {workPartnerships.intro}
          </p>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold mb-8 text-center text-foreground">
            Partnership Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workPartnerships.opportunities.map((opportunity, index) => (
              <div key={index} className="card">
                <h3 className="text-2xl font-semibold mb-3 text-primary">
                  {opportunity.title}
                </h3>
                <p className="text-foreground-light leading-relaxed">
                  {opportunity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-accent text-white">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Let's Work Together
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you're a restaurant, church, business, or organization, we'd love to explore how we can partner together.
          </p>
          <a
            href={emailHref}
            className="btn bg-white text-accent hover:bg-background-light inline-block"
          >
            Email Us to Offer Work or Partnership
          </a>
        </div>
      </section>

      {/* Additional Info */}
      <section className="section-padding bg-background-light">
        <div className="container-custom max-w-4xl">
          <div className="card text-center">
            <h2 className="text-2xl font-semibold mb-4 text-foreground">
              Every Partnership Makes a Difference
            </h2>
            <p className="text-lg leading-relaxed text-foreground-light max-w-2xl mx-auto">
              When local businesses, churches, and organizations partner with us, we can reach more neighbors, 
              provide more opportunities, and build a stronger community together. Your partnership helps create 
              pathways forward for neighbors who are ready to work and grow.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

