import { cookies } from "next/headers";
import { parseLocale } from "@/lib/i18n";
import {
  getPublishedExperiences,
  getPublishedProjects,
  getSiteSettings,
  getSkills,
} from "@/lib/data/portfolio";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { SelectedWorkSection } from "@/components/portfolio/SelectedWorkSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { CapabilitiesSection } from "@/components/portfolio/CapabilitiesSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Footer } from "@/components/portfolio/Footer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const cookieStore = await cookies();
  const locale = parseLocale(cookieStore.get("portfolio_locale")?.value);

  const [settingsRes, projectsRes, experiencesRes, skillsRes] =
    await Promise.all([
      getSiteSettings(),
      getPublishedProjects(),
      getPublishedExperiences(),
      getSkills(),
    ]);

  const settings = settingsRes.data;
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined;

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)]">
      <Navbar
        ownerNameTh={settings.ownerNameTh}
        ownerNameEn={settings.ownerNameEn}
        roleTitleTh={settings.roleTitleTh}
        roleTitleEn={settings.roleTitleEn}
      />
      <main>
        <HeroSection
          settings={settings}
          locale={locale}
          isFallback={settingsRes.isFallback}
        />
        <SelectedWorkSection projects={projectsRes.data} locale={locale} />
        <ExperienceSection experiences={experiencesRes.data} locale={locale} />
        <CapabilitiesSection skills={skillsRes.data} locale={locale} />
        <AboutSection settings={settings} locale={locale} />
        <ContactSection
          settings={settings}
          turnstileSiteKey={turnstileSiteKey}
        />
      </main>
      <Footer
        ownerNameTh={settings.ownerNameTh}
        ownerNameEn={settings.ownerNameEn}
        locale={locale}
      />
    </div>
  );
}
