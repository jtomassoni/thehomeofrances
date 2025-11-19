import { siteContent } from '@/content/siteContent';

// Note: This page uses mailto: links for now.
// Later we can integrate Formspree / serverless forms here.

export default function Volunteer() {
  const { volunteer } = siteContent;
  const emailHref = `mailto:${siteContent.contact.email}?subject=${encodeURIComponent(volunteer.emailSubject)}&body=${encodeURIComponent(volunteer.emailBody)}`;

  return (
    <>
      {/* Page Header */}
      <section className="section-padding bg-background-light border-b border-gray-200" aria-label="Page header">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
            {volunteer.title}
          </h1>
          <p className="text-xl text-center text-foreground-light max-w-2xl mx-auto">
            {volunteer.intro}
          </p>
        </div>
      </section>

      {/* Ways to Help */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold mb-8 text-center text-foreground">
            Ways You Can Help
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {volunteer.waysToHelp.map((way, index) => (
              <div key={index} className="card">
                <h3 className="text-2xl font-semibold mb-3 text-primary">
                  {way.title}
                </h3>
                <p className="text-foreground-light leading-relaxed">
                  {way.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Send us an email and we'll get back to you about volunteer opportunities.
          </p>
          <a
            href={emailHref}
            className="btn bg-white text-primary hover:bg-background-light inline-block"
          >
            Email Us to Volunteer
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-background-light">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold mb-8 text-center text-foreground">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {volunteer.faq.map((item, index) => (
              <div key={index} className="card">
                <h3 className="text-xl font-semibold mb-3 text-primary">
                  {item.question}
                </h3>
                <p className="text-foreground-light leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

