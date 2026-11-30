import ContactForm from "./ContactForm";
import DownloadResumeBadge from "./DownloadResumeBadge";

export default function CTA() {
  return (
    <section id="contact" className="flex min-h-[calc(100vh-var(--header-height))] w-full flex-col justify-center bg-dark">
      <div className="mx-auto flex w-full max-w-360 items-center justify-between gap-20 px-20 py-30">
        <div className="flex max-w-145 flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-4">
            <p className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-overline text-transparent">
              NEXT STEPS
            </p>
            <p className="text-display-lg text-primary">Let&rsquo;s create something meaningful</p>
          </div>
          <p className="text-body-lg text-muted">
            Looking for design leadership to elevate your product experience? I&rsquo;m
            currently booking Q4 roles and long-term consulting.
          </p>
          <DownloadResumeBadge />
        </div>
        <div className="w-150 shrink-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
