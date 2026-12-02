'use client';

import { motion } from 'framer-motion';
import ExpandableImage from '@/components/ExpandableImage';
import ProjectArticle, { ArticleSection, Divider } from '@/components/ProjectArticle';
import { fadeUp } from '@/lib/motion';

const DEVPOST = 'https://devpost.com/software/ratatouille-u86zig';
const sections = [
  { id: 'overview', title: 'Overview' },
  { id: 'schematics', title: 'Schematics' },
  { id: 'proof-of-concept', title: 'Proof of concept' },
];

export default function RatatouillePage() {
  return (
    <ProjectArticle
      slug="ratatouille"
      sections={sections}
      hero={
        <motion.div variants={fadeUp} className="mt-10">
          <ExpandableImage src="/projects/ratatouille/cover.jpg" alt="The Ratatouille logo next to Remy, a cartoon rat in a chef’s hat" width={1600} height={900} priority />
        </motion.div>
      }
    >
      <Divider />
      <ArticleSection id="schematics" title="Schematics">
        <div className="mt-8">
          <ExpandableImage src="/projects/ratatouille/schematic.png" alt="KiCad schematic of the wearable: USB-C power input, ESP32 camera, ESP32-S3 with servo, laser and display connections" width={1408} height={1043} caption="The wiring, drawn in KiCad: one power bank feeds both boards, the servos and the laser." />
        </div>
        <div className="mt-8">
          <ExpandableImage src="/projects/ratatouille/enclosure.png" alt="Three views of the 3D-printed enclosure showing the pan-tilt laser on top, the camera window, and both boards on a perfboard carrier" width={1800} height={647} caption="The 3D-printed box: pan-tilt laser on top, camera behind a window, both boards on one carrier." />
        </div>
      </ArticleSection>

      <Divider />
      <ArticleSection id="proof-of-concept" title="Proof of concept">
        <div className="mt-8">
          <ExpandableImage src="/projects/ratatouille/detections.jpg" alt="A grid of camera frames from a kitchen counter with boxes labelled tomato, lime and avocado" width={1408} height={1024} caption="Frames from the chest camera with the tomato, lime and avocado the detector learned to find." />
        </div>
      </ArticleSection>

      <Divider />
      <motion.div variants={fadeUp} className="mt-14">
        <a
          href={DEVPOST}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between border border-black/10 px-6 py-5 text-base text-neutral-700 transition-colors duration-200 hover:bg-black/[0.02] hover:text-black"
        >
          <span>Read the full story on Devpost</span>
          <span aria-hidden="true">↗</span>
        </a>
      </motion.div>
    </ProjectArticle>
  );
}
