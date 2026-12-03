'use client';

import { motion } from 'framer-motion';
import ExpandableImage from '@/components/ExpandableImage';
import ProjectArticle from '@/components/ProjectArticle';
import { fadeUp } from '@/lib/motion';

/** Just the overview: the repo has the schematics, enclosure and code. */
export default function RatatouillePage() {
  return (
    <ProjectArticle slug="ratatouille">
      <motion.div variants={fadeUp} className="mt-10">
        <ExpandableImage src="/projects/ratatouille/cover.jpg" alt="The Ratatouille logo next to Remy, a cartoon rat in a chef’s hat" width={1600} height={900} priority />
      </motion.div>
    </ProjectArticle>
  );
}
