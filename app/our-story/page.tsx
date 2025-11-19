import Image from 'next/image';
import { siteContent } from '@/content/siteContent';

export default function OurStory() {
  const { ourStory } = siteContent;

  return (
    <>
      {/* Page Header */}
      <section className="section-padding bg-background-light border-b border-gray-200" aria-label="Page header">
        <div className="container-custom max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-foreground">
            Our Story
          </h1>
          <p className="text-xl text-center text-foreground-light max-w-2xl mx-auto">
            Learn about Frances and the mission behind The Home of Frances
          </p>
        </div>
      </section>

      {/* Who is Frances */}
      <section className="section-padding bg-background">
        <div className="container-custom max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-semibold mb-6 text-foreground">
                {ourStory.frances.title}
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-foreground-light">
                {ourStory.frances.content.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative w-full h-[400px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={ourStory.frances.image}
                alt="Frances serving the community"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Elizabeth House */}
      <section className="section-padding bg-background-light">
        <div className="container-custom max-w-4xl">
          <h2 className="text-3xl font-semibold mb-6 text-foreground">
            {ourStory.elizabethHouse.title}
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-foreground-light">
            {ourStory.elizabethHouse.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Join Us in Making a Difference
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Whether you want to volunteer, donate, or partner with us, there's a place for you here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/volunteer" className="btn bg-white text-primary hover:bg-background-light">
              Volunteer With Us
            </a>
            <a href="/work-partnerships" className="btn bg-accent text-white hover:bg-accent-light">
              Partner With Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

