import { ReactNode } from "react";

interface Props {
  id: string;
  number: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** The top padding clears the fixed header, so in-page links land with the heading in view. */
export function Section({ id, number, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 lg:py-28">
      <div className="wrap">
        <div data-reveal className="max-w-3xl">
          <p aria-hidden className="font-mono text-sm text-glow">{number}</p>
          <h2 id={`${id}-title`} tabIndex={-1} className="mt-3 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-dim">{intro}</p>}
        </div>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}
