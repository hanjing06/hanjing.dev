'use client';

import { motion } from 'framer-motion';
import ExpandableImage from '@/components/ExpandableImage';
import ProjectArticle, { ArticleSection, Divider, Prose, articleLink } from '@/components/ProjectArticle';
import { fadeUp } from '@/lib/motion';

const sections = [
  { id: 'overview', title: 'Overview' },
  { id: 'functional-responsibilities', title: 'Functional Responsibilities' },
  { id: 'requirements-to-circuit', title: 'Turning requirements into a circuit' },
  { id: 'schematic-design', title: 'Building the schematic in KiCad' },
  { id: 'component-placement', title: 'Placement before routing' },
  { id: 'pcb-routing', title: 'Routing for clarity and reliability' },
];

const responsibilities = [
  {
    title: '1. Power & HV Control',
    items: ['LV switch interface', 'HV switch interface', 'Pre-charge button input', 'Pre-charge contactor feedback', 'Main contactor feedback', 'HV active indication', 'BMS interface signals'],
  },
  {
    title: '2. Driver Inputs',
    items: ['Accelerator pedal (ADC input)', 'Brake pedal (ADC/digital input)', 'Brake light trigger output'],
  },
  {
    title: '3. Mode Control',
    items: ['Ready mode switch', 'Charge mode switch', 'Mode select (SPDT)', 'Gear selector (SPST)'],
  },
  {
    title: '4. Lighting Control',
    items: ['Brake lights', 'Daytime running lights', 'Left turn signal', 'Right turn signal', 'Hazard lights', 'Rear signal outputs'],
  },
  {
    title: '5. Safety Inputs',
    items: ['HV active confirmation', 'Thermal shutdown', 'Pre-charge verification before main contactor closure'],
  },
];

export default function SunstangPage() {
  return (
    <ProjectArticle
      slug="sunstang-vcu-2026"
      sections={sections}
      hero={
        <>
          <Divider />
          <motion.div variants={fadeUp} className="mt-14">
            <ExpandableImage
              src="/projects/sunstang-vcu-2026/thumbnail.jpeg"
              alt="Sunstang vehicle control unit development workspace"
              width={5712}
              height={4284}
              className="max-h-[560px] w-full object-cover"
              priority
            />
          </motion.div>
        </>
      }
    >
      <Divider />
      <motion.div variants={fadeUp} className="mt-14">
        <ExpandableImage
          src="/projects/sunstang-vcu-2026/high-level.png"
          alt="High-level diagram of the Sunstang vehicle control unit"
          width={1047}
          height={812}
          className="w-full object-cover"
          caption="High-Level Diagram"
        />
      </motion.div>

      <ArticleSection id="functional-responsibilities" title="Functional Responsibilities">
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {responsibilities.map(({ title, items }) => (
            <div key={title}>
              <h3 className="text-sm text-black">{title}</h3>
              <ul className="mt-3 space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-neutral-600">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ArticleSection>

      <Divider />
      <ArticleSection id="requirements-to-circuit" title="Turning vehicle requirements into a circuit">
        <Prose>
          <p>
            As part of the Driver Controls Team, my main task was to build the
            PCB for the vehicle control unit. Its main role is to know what the
            driver was requesting, whether the high-voltage system was ready,
            and which outputs could be enabled safely. I grouped those
            requirements into power and contactor control, driver inputs, mode
            selection, lighting, and safety feedback. That list became the
            architecture of the board.
          </p>
          <p>
            This approach made each signal answer the same questions: where
            does it originate, what voltage can appear on it, what should the
            STM32 see, and what must happen if the signal is missing or invalid?
            Thinking in signal paths kept the design grounded in the actual
            vehicle instead of treating the PCB as an isolated electronics
            exercise.
          </p>
        </Prose>
      </ArticleSection>

      <ArticleSection id="schematic-design" title="Building the schematic in KiCad">
        <Prose>
          <p>
            We used KiCad because it is open source and easy to learn. There
            was also a legacy version of the old board that we were improving
            on top of. The hardest part was making sure all the parts and logic
            were correct and at the right values.
          </p>
        </Prose>
        <ExpandableImage
          figureClassName="mt-10"
          src="/projects/sunstang-vcu-2026/schematic.png"
          alt="KiCad schematic for the Sunstang vehicle control unit"
          width={1592}
          height={1192}
          className="w-full object-cover"
          caption="Functional circuit blocks in the KiCad schematic."
        />
      </ArticleSection>

      <ArticleSection id="component-placement" title="Placement before routing">
        <Prose>
          <p>
            There were a lot of iterations that were made before the final
            decision. It was important to think physically where everything
            was routed for the driver to easily understand as well.
          </p>
          <p>
            Therefore, the component placement had to be treated as a system
            problem. Connectors had to match how the board would be wired and
            serviced. Interface components needed to remain close to the
            signals they protected or conditioned. The Nucleo headers needed
            enough space for assembly while still keeping related signal paths
            short and understandable.
          </p>
          <p>
            I repeatedly moved functional groups until the board reflected the
            same flow as the schematic: vehicle connection, interface circuit,
            then controller. That reduced unnecessary crossings and made the
            final routing easier to inspect. It also left a more useful visual
            map for debugging because a physical area of the board corresponds
            to a specific vehicle function.
          </p>
        </Prose>
        <ExpandableImage
          figureClassName="mt-10"
          src="/projects/sunstang-vcu-2026/pcb.png"
          alt="KiCad PCB layout for the Sunstang vehicle control unit"
          width={1734}
          height={1203}
          className="w-full object-cover"
          caption="Component placement and routed board in KiCad."
        />
      </ArticleSection>

      <ArticleSection id="pcb-routing" title="Routing for clarity and reliability">
        <Prose>
          <p>
            Routing was a balancing act between electrical priorities and
            readability. I routed power and higher-current output paths first,
            then sensitive analog pedal signals, and finally the remaining
            digital control lines. Keeping those categories visually distinct
            helped avoid long parallel runs between noisy outputs and
            measurement signals.
          </p>
          <p>
            I also paid close attention to return paths, trace length, and the
            number of layer changes. A short-looking trace is not necessarily a
            good trace if its return current has to take a complicated path.
            Reviewing the board by functional loop, rather than one net at a
            time, made it easier to identify routing that could become fragile
            or difficult to diagnose.
          </p>
          <p>
            The final pass was deliberately methodical: verify connector pin
            order against the harness, confirm net classes and clearances, run
            KiCad&apos;s electrical and design-rule checks, and inspect each
            circuit against the schematic. Only after those checks did the
            layout feel ready to move from a screen to a manufactured board.
          </p>
        </Prose>
        <ExpandableImage
          figureClassName="mt-10"
          src="/projects/sunstang-vcu-2026/board.jpg"
          alt="Assembled Sunstang vehicle control unit PCB"
          width={4889}
          height={3741}
          className="w-full object-cover"
          caption="The manufactured PCB during assembly and validation."
        />
      </ArticleSection>

      <Divider />
      <motion.div variants={fadeUp} className="mt-14">
        <h2 className="text-2xl text-black">A special thanks</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-700">
          I wanna give a special thank you to{' '}
          <a href="https://www.linkedin.com/in/xiuting-s/" target="_blank" rel="noopener noreferrer" className={articleLink}>
            Xiuting Shi
          </a>{' '}
          for teaching and mentoring me through the whole process. From explaining what a MOSFET is, to finalizing the design, thank you.
        </p>
      </motion.div>
    </ProjectArticle>
  );
}
