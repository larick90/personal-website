import ContactForm from "./ContactForm";
import DownloadResumeBadge from "./DownloadResumeBadge";

export default function CTA() {
  return (
    <section id="contact" className="flex min-h-[calc(100svh-var(--header-height))] w-full flex-col justify-center bg-dark">
      <div className="mx-auto flex w-full max-w-360 flex-col items-start justify-between gap-12 px-5 py-16 md:px-10 xl:flex-row xl:items-center xl:gap-20 xl:px-20 xl:py-30">
        <div className="flex max-w-145 flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-4">
            <p className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-overline text-transparent">
              NEXT STEPS
            </p>
            <p className="text-display-lg-mobile text-primary md:text-display-lg">Let&rsquo;s create something meaningful</p>
          </div>
          <p className="text-body-lg text-muted">
            Looking for design leadership to elevate your product experience? I&rsquo;m
            currently booking Q4 roles and long-term consulting.
          </p>
          <div className="self-center xl:self-auto">
            <DownloadResumeBadge />
          </div>
        </div>
        <div className="w-full xl:w-150 xl:shrink-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
