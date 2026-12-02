import Link from 'next/link';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import ProjectsSection from './sections/ProjectsSection';
import SimpleContent, { type SimpleContentProps } from './simple/SimpleContent';

/**
 * The home page: one scrolling page of landing (with a desk drawing whose
 * lamp leads into the 3D desk), experience, projects and about (with a small
 * link to the blog).
 * Each section is the same component its own route renders; the contact
 * links live in the footer.
 */
export default function SimpleHome(props: SimpleContentProps) {
  return (
    <main>
      <section className="-mt-16">
        <SimpleContent {...props} />
      </section>

      <ExperienceSection heading="h2" inView />
      <ProjectsSection heading="h2" inView />
      <AboutSection heading="h2" inView>
        <p className="pt-2 text-sm">
          <Link href="/blog" className="text-neutral-500 underline underline-offset-4 transition-colors duration-200 hover:text-black">
            read the blog →
          </Link>
        </p>
      </AboutSection>
    </main>
  );
}
