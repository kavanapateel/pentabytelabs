import clsx from 'clsx';

export const Section = ({
  id,
  children,
  className,
  background = 'default',
  ...props
}) => {
  const backgrounds = {
    default: 'bg-[var(--background)]',
    muted: 'bg-[linear-gradient(180deg,var(--background)_0%,var(--section-alt)_10%,var(--section-alt)_90%,var(--background)_100%)]',
    dark: 'bg-[var(--foreground)] text-[var(--background)]',
  };

  return (
    <section
      id={id}
      className={clsx('py-8 md:py-12 lg:py-14', backgrounds[background], className)}
      {...props}
    >
      {children}
    </section>
  );
};
