'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import ArticleTableOfContents from '@/components/ArticleTableOfContents';
import ViewCount, { ReadMarker } from '@/components/ViewCount';
import { linkWords } from '@/components/linkWords';
import { getProject } from '@/content/projects';
import { backLink, detailTop, pageTitle } from '@/lib/layout';
import { articleContainer, fadeUp } from '@/lib/motion';

/** Warm inline link used in the write-ups (names of people, sources). */
export const articleLink =
  'border-b border-[#8f3f2c]/40 text-[#8f3f2c] transition-colors duration-300 hover:border-[#6f301f] hover:text-[#6f301f]';

/** Yellow chips: a project's tags, and its tools and skills. */
export function Tags({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <span key={item} className="bg-[#e0b24c] px-3 py-1 text-xs text-black">
          {item}
        </span>
      ))}
    </div>
  );
}

/** The thin rule between sections. */
export function Divider() {
  return <motion.div variants={fadeUp} className="mt-16 border-t border-black/10" />;
}

/** Body text of a section. */
export function Prose({ children, className = 'mt-6' }: { children: ReactNode; className?: string }) {
  return <div className={`${className} space-y-5 text-base leading-relaxed text-neutral-700`}>{children}</div>;
}

/** A titled section the table of contents can jump to (its `id` must be listed in `sections`). */
export function ArticleSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <motion.section id={id} variants={fadeUp} className="scroll-mt-32 pt-14">
      <h2 className="text-2xl text-black">{title}</h2>
      {children}
    </motion.section>
  );
}

type ProjectArticleProps = {
  slug: string;
  /** Table of contents; "overview" is always first. Leave out on a page with only the overview. */
  sections?: { id: string; title: string }[];
  /** Between the header and the table of contents (a cover photo, usually). */
  hero?: ReactNode;
  /** Everything after the overview. */
  children: ReactNode;
};

/**
 * The frame of every project write-up, filled from content/projects.ts: back
 * link, title (and GitHub link), summary, date line, tags, table of contents (if any),
 * the overview, then the page's own sections, and its tools and skills last.
 * The date line ends with the page's view and read counts.
 */
export default function ProjectArticle({ slug, sections, hero, children }: ProjectArticleProps) {
  const { title, summary, meta, repo, tags, tools, overview, links } = getProject(slug);
  return (
    <main className="min-h-screen">
      <motion.section
        variants={articleContainer}
        initial="hidden"
        animate="show"
        className={`site-container min-w-0 break-words ${detailTop} pb-16 sm:pb-24`}
      >
        <motion.div variants={fadeUp}>
          <Link href="/projects" className={backLink}>
            ← back to projects
          </Link>
        </motion.div>

        <motion.div variants={fadeUp} className="flex min-w-0 items-start gap-3 sm:gap-4">
          <h1 className={`min-w-0 ${pageTitle}`}>{title}</h1>
          {repo ? (
            // one title line tall, so the icon sits centred on the first line even when the title wraps
            <a href={repo} target="_blank" rel="noopener noreferrer" className="-mx-2 flex h-12 shrink-0 items-center px-2 sm:h-15">
              <Image
                src="/icons/github.png"
                alt={`${title} on GitHub`}
                width={28}
                height={28}
                className="h-7 w-7 opacity-70 transition-opacity duration-200 hover:opacity-100"
              />
            </a>
          ) : null}
        </motion.div>
        <motion.p variants={fadeUp} className="mt-3 text-lg text-neutral-600">
          {summary}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-4 text-sm text-neutral-600">
          {meta}
          <ViewCount page={`project/${slug}`} prefix=" · " />
        </motion.p>
        <motion.div variants={fadeUp}>
          <Tags items={tags} className="mt-5" />
        </motion.div>

        {hero}

        <Divider />
        {sections ? <ArticleTableOfContents sections={sections} /> : null}

        <ArticleSection id="overview" title="Overview">
          <Prose>
            {overview.map((paragraph) => (
              <p key={paragraph}>{links ? linkWords(paragraph, links, articleLink) : paragraph}</p>
            ))}
          </Prose>
        </ArticleSection>

        {children}

        <Divider />
        <motion.section variants={fadeUp} className="mt-14 pb-8">
          <h2 className="text-2xl text-black">Tools & Skills</h2>
          <Tags items={tools} className="mt-5" />
        </motion.section>
        <ReadMarker page={`project/${slug}`} />
      </motion.section>
    </main>
  );
}
