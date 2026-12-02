'use client';

import { motion } from 'framer-motion';
import ExpandableImage from '@/components/ExpandableImage';
import ProjectArticle, { ArticleSection, Divider, Prose } from '@/components/ProjectArticle';
import { fadeUp } from '@/lib/motion';

const sections = [
  { id: 'overview', title: 'Overview' },
  { id: 'state-design', title: 'State design' },
  { id: 'logic-minimization', title: 'Logic minimization' },
  { id: 'implementation', title: 'Implementation' },
  { id: 'takeaways', title: 'Takeaways' },
];

export default function MooreFsmPage() {
  return (
    <ProjectArticle
      slug="moore-fsm-sequence-detector"
      sections={sections}
      hero={
        <>
          <Divider />
          <motion.div variants={fadeUp} className="mt-14">
            <ExpandableImage
              src="/projects/moore-fsm-sequence-detector/cover.jpg"
              alt="DE10-Standard FPGA board used for the Moore FSM sequence detector"
              width={2268}
              height={3024}
              priority
              className="h-[420px] w-full object-cover object-top sm:h-[560px]"
            />
          </motion.div>
        </>
      }
    >
      <Divider />
      <ArticleSection id="state-design" title="Building the state design">
        <Prose>
          <p>
            I started by mapping the detector into states that represented how
            much of the current sequence had already been matched. Because the
            output in a Moore FSM depends on state instead of the immediate
            input, the state diagram had to carry both progress through the
            bit pattern and whether the output should be active.
          </p>
          <p>
            From there, I built a state table with current state, next state
            for x = 0 and x = 1, and output z. This made the design easier to
            reason about before touching gates: every transition had a clear
            purpose, and every output value could be traced back to a named
            state.
          </p>
        </Prose>
        <div className="mt-10">
          <ExpandableImage
            src="/projects/moore-fsm-sequence-detector/state-diagram.png"
            alt="State diagram showing the bit sequences and Moore FSM states S0 through S7"
            width={1600}
            height={1284}
            caption="State diagram showing the target sequence, output states, and transitions."
          />
        </div>
      </ArticleSection>

      <Divider />
      <ArticleSection id="logic-minimization" title="Comparing state assignments">
        <Prose>
          <p>
            I compared a guideline-based state assignment against a Gray-code
            assignment. The goal was to keep related states adjacent where it
            helped reduce the final logic, then use Karnaugh maps to derive
            the D flip-flop input equations and output equation.
          </p>
          <p>
            The selected implementation used three D flip-flops and simplified
            sum-of-products equations for Q1+, Q2+, Q3+, and z. After
            counting the required gates and gate inputs, the guideline-based
            assignment came out as the cleaner and lower-cost option, so that
            became the circuit I implemented.
          </p>
        </Prose>
        <div className="mt-10">
          <ExpandableImage
            src="/projects/moore-fsm-sequence-detector/k-maps.jpg"
            alt="Karnaugh maps and simplified Boolean equations for the Moore FSM"
            width={1530}
            height={2009}
            caption="K-maps used to simplify the next-state and output logic."
          />
        </div>
      </ArticleSection>

      <Divider />
      <ArticleSection id="implementation" title="Implementing and verifying the circuit">
        <Prose>
          <p>
            The final circuit was implemented structurally in Quartus with
            D flip-flops, AND gates, OR gates, and inverters. I kept the logic
            organized around the derived equations so the schematic stayed
            readable and each signal could be debugged from input x through
            the next-state logic.
          </p>
          <p>
            Verification came through waveform simulation. The test sequence
            stepped through the expected states on clock edges, then drove z
            high only after the valid pattern was received. That simulation
            was the bridge between the handwritten logic work and the FPGA
            implementation.
          </p>
        </Prose>
        <div className="mt-10 space-y-10">
          <ExpandableImage
            src="/projects/moore-fsm-sequence-detector/quartus-schematic.png"
            alt="Quartus schematic for the Moore FSM sequence detector circuit"
            width={1928}
            height={994}
            caption="Quartus gate-level schematic with D flip-flops, combinational logic, pins, and output z."
          />
          <ExpandableImage
            src="/projects/moore-fsm-sequence-detector/simulation-waveform.png"
            alt="Quartus simulation waveform for CLK, Rx, x, and z"
            width={1816}
            height={504}
            caption="Simulation waveform verifying the detector output z."
          />
        </div>
      </ArticleSection>

      <Divider />
      <ArticleSection id="takeaways" title="Takeaways">
        <Prose>
          <p>
            This project made digital logic feel less abstract. A small change
            in state assignment could affect the amount of hardware needed,
            and the cleanest design was the one that stayed traceable from
            state diagram to truth table to K-map to schematic.
          </p>
          <p>
            It also gave me practice communicating engineering tradeoffs. The
            final answer was not just a working detector; it was a reasoned
            choice between two implementations, backed by cost analysis and
            verified through simulation.
          </p>
        </Prose>
      </ArticleSection>
    </ProjectArticle>
  );
}
