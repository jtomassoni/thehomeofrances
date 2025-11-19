import Link from 'next/link';

interface CalloutPanelProps {
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  variant?: 'primary' | 'accent' | 'light';
}

export default function CalloutPanel({
  title,
  body,
  ctaLabel,
  ctaHref,
  variant = 'primary',
}: CalloutPanelProps) {
  const variantClasses = {
    primary: 'bg-primary text-white',
    accent: 'bg-accent text-white',
    light: 'bg-background-light text-foreground border border-gray-200',
  };

  const buttonClasses = {
    primary: 'bg-white text-primary hover:bg-background-light',
    accent: 'bg-white text-accent hover:bg-background-light',
    light: 'bg-primary text-white hover:bg-primary-dark',
  };

  return (
    <div className={`${variantClasses[variant]} rounded-lg p-8 md:p-10 text-center`}>
      <h2 className="text-3xl font-semibold mb-4">
        {title}
      </h2>
      <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
        {body}
      </p>
      <Link
        href={ctaHref}
        className={`btn ${buttonClasses[variant]} inline-block`}
      >
        {ctaLabel}
      </Link>
    </div>
  );
}

