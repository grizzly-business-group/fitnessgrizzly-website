import type { Metadata } from "next";
import { withShare } from "@/lib/seo";
import PageShell from "@/components/page/PageShell";
import PageHero from "@/components/page/PageHero";
import { Section, SectionHead } from "@/components/page/Blocks";
import { Button, FobDot } from "@/components/ui/primitives";
import { careers } from "@/lib/data/site-pages/careers";
import { locations } from "@/lib/data/locations";
import { links, site } from "@/lib/data/site";
import wFloor from "@/public/media/wautoma/wautoma-main-floor.jpg";
import { to } from "@/lib/paths";

/**
 * Careers. The application is the live Google Form "Grizzly Fitness Job Application" (lib/data/site.ts → links.careers),
 * embedded right on the page so applicants never leave the site (docs.google.com is allowed in the CSP's frame-src,
 * same as /cancel). One clear action: the hero button jumps to the form. A plain link opens it in a new tab as a
 * fallback. With formReady off, the page falls back to the email application.
 */
export const metadata: Metadata = withShare({
  title: { absolute: "Careers | Work at Grizzly Fitness" },
  description:
    "Work at Grizzly Fitness: we hire club leads, gym staff, personal trainers and coaches, cleaning staff and maintenance at our gyms. Apply online in about 5 minutes.",
  alternates: { canonical: "/careers" },
});

const crumbs = [{ name: "Careers", path: "/careers" }];
const linkCls = "font-semibold text-bone underline decoration-lamp underline-offset-4 hover:text-lamp";

export default function CareersPage() {
  const formReady = links.careers.formReady;
  const formUrl = links.careers.href;
  return (
    <PageShell crumbs={crumbs}>
      <PageHero
        crumbs={crumbs}
        eyebrow="Careers"
        title={<>Work at{" "}<br />Grizzly.</>}
        lead={careers.intro}
        photo={{ src: wFloor, alt: "The main floor at Grizzly Fitness Wautoma", position: "50% 55%" }}
      >
        {formReady ? (
          <Button href={to("#apply")} arrow>
            Apply now
          </Button>
        ) : (
          <Button href={to(careers.emailApply)} arrow>
            Email us to apply
          </Button>
        )}
      </PageHero>

      <Section labelledBy="roles-title">
        <SectionHead
          id="roles-title"
          eyebrow="Roles"
          title={<>The kind of{" "}<br />work we hire for.</>}
          intro="These are the roles on our job application. We don't post individual openings here. Apply and tell us what you're interested in."
        />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {careers.roles.map((r, i) => (
            <li key={r} className="flex flex-col gap-3 border-t-2 border-lamp bg-charcoal p-7" data-loc-reveal>
              <span className="font-display text-[15px] font-extrabold tracking-[0.12em] text-lamp">0{i + 1}</span>
              <h3 className="font-display text-[28px] font-bold uppercase leading-none">{r}</h3>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="apply" labelledBy="apply-title" tone="charcoal">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4" data-loc-reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHead id="apply-title" eyebrow="Apply" title={<>Ready to{" "}<br />make an impact?</>} className="!block" />
              {formReady ? (
                <>
                  <p className="mt-6 text-[17px] leading-[1.65] text-bone-2">{careers.process}</p>
                  <p className="mt-5 text-[14px] text-bone-2">
                    Form not showing?{" "}
                    <a href={formUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      Open the application in a new tab<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    . Questions? Email{" "}
                    <a href={to(`mailto:${site.email}?subject=Careers`)} className={linkCls}>{site.email}</a>.
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-6 text-[17px] leading-[1.65] text-bone-2">{careers.interim}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button href={to(careers.emailApply)} arrow>
                      Email us to apply
                    </Button>
                  </div>
                  <p className="mt-5 text-[14px] text-bone-2">
                    Opens your email app, addressed to {site.email}, with the details we need already listed.
                  </p>
                </>
              )}
              <h3 className="mt-10 hidden text-[12px] font-bold uppercase tracking-[0.14em] text-steel lg:block">Our gyms</h3>
              <ul className="mt-4 hidden divide-y divide-[var(--line)] border-y border-[var(--line)] lg:block">
                {locations.map((l) => (
                  <li key={l.slug}>
                    <a href={to(`/locations/${l.slug}`)} className="flex items-center gap-3 py-3 font-display text-[22px] font-bold uppercase leading-none hover:text-lamp">
                      <FobDot color={l.color} size={10} />
                      {l.town}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {formReady && (
            <div className="lg:col-span-8">
              <iframe
                src={`${formUrl}?embedded=true`}
                title="Grizzly Fitness job application"
                loading="lazy"
                className="block h-[6100px] w-full rounded-[2px] border-0 bg-white sm:h-[5300px] lg:h-[5100px]"
              />
            </div>
          )}
        </div>
      </Section>
    </PageShell>
  );
}
