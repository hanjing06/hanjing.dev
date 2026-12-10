'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useId, useState } from 'react';
import { experience, type Experience } from '@/content/experience';
import { easeFade, fadeUp, pageContainer } from '@/lib/motion';
import { pageTitle, pageTop } from '@/lib/layout';
import { reveal, type SectionProps } from './reveal';

const linkClass =
  'text-neutral-500 underline decoration-black/30 underline-offset-4 transition-colors duration-200 hover:text-black hover:decoration-black';

/** Experience: one row per role, dates on the left, newest first. Rows with bullets open like a dropdown. */
export default function ExperienceSection({ heading = 'h1', inView = false }: SectionProps) {
  const Heading = heading === 'h1' ? motion.h1 : motion.h2;
  return (
    <motion.section
      variants={pageContainer}
      {...reveal(inView)}
      id="experience"
      className={`site-container scroll-mt-16 ${inView ? 'py-16' : `${pageTop} pb-32`}`}
    >
      <Heading variants={fadeUp} className={`mb-10 ${pageTitle}`}>
        experience.
      </Heading>

      <ol className="divide-y divide-black/10 border-y border-black/10">
        {experience.map((job) => (
          <Job key={`${job.company} ${job.role}`} job={job} />
        ))}
      </ol>
    </motion.section>
  );
}

function Job({ job }: { job: Experience }) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const bullets = job.bullets ?? [];
  const role = (
    <>
      {job.role}
      {job.upcoming ? <span className="bg-[#e0b24c] px-2 py-0.5 text-xs text-black">incoming</span> : null}
    </>
  );

  return (
    <motion.li variants={fadeUp} className="grid gap-1 py-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <p className="text-sm text-neutral-500 md:pt-1">{job.when}</p>

      <div>
        <h3 className="text-xl text-black">
          {bullets.length ? (
            <button
              type="button"
              onClick={() => setOpen((was) => !was)}
              aria-expanded={open}
              aria-controls={panel}
              className="group flex w-full items-start justify-between gap-4 text-left"
            >
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">{role}</span>
              <Chevron open={open} />
            </button>
          ) : (
            <span className="flex flex-wrap items-center gap-x-3 gap-y-1">{role}</span>
          )}
        </h3>
        <p className="mt-0.5 text-base text-neutral-600">
          {job.companyHref ? (
            <a href={job.companyHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {job.company}
            </a>
          ) : (
            job.company
          )}
        </p>

        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              id={panel}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: easeFade }}
              className="overflow-hidden"
            >
              <ul className="list-disc space-y-1.5 pt-4 pl-5 text-sm leading-relaxed text-neutral-600 marker:text-neutral-400 sm:text-base">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

/** Points down when closed, up when open. */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={`mt-1.5 size-4 shrink-0 text-neutral-400 transition-[rotate,color] duration-200 group-hover:text-black ${open ? 'rotate-180' : ''}`}
    >
      <path d="M3.5 6 L8 10.5 L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
