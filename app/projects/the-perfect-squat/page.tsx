'use client';

import ExpandableImage from '@/components/ExpandableImage';
import ProjectArticle, { ArticleSection, Divider, Prose } from '@/components/ProjectArticle';

const sections = [
  { id: 'overview', title: 'Overview' },
  { id: 'the-beginning', title: 'The Beginning' },
  { id: 'tech-stack', title: 'Figuring out the tech stack' },
  { id: 'current-stage', title: 'Current stage' },
];
const linkedInPost =
  'https://www.linkedin.com/posts/hanjing-lin-790252113_we-locked-in-and-it-actually-worked-activity-7443047991311007744-aKQE?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAABxVrtwBRMk0uRF6R3XVVWeCli2jUS9r7K8';

export default function SquatPage() {
  return (
    <ProjectArticle slug="the-perfect-squat" sections={sections}>
      <Divider />
      <ArticleSection id="the-beginning" title="The Beginning">
        <Prose>
          <p>
            Right when Google&apos;s MediaPipe framework was growing immense traction back in November of 2025,
            it got Mats and I thinking about all the possibilites that could be possible with this technology.
          </p>
          <p>The main problem was that we were unfamiliar and inexperience.</p>
          <p>We had no idea where to start.</p>
          <p>That&apos;s when we started to fall in the hole of tutorial hell.</p>
        </Prose>
      </ArticleSection>

      <Divider />
      <ArticleSection id="tech-stack" title="Figuring out the tech stack">
        <Prose>
          <p>
            We knew from the get go that we wanted to track the linearity of a bar path but in order to do this,
            we needed to think about the: model, framework, data, libraries, and the gpu.
          </p>
          <p>
            First, we needed to choose a model to train. For this, we decided to choose Ultralytics YOLOv8-pose model
            due to its fast but precise performance. It is a smaller model than the YOLO11, however, for our task,
            the YOLOv8 was enough.
          </p>
          <p>
            Next, is a dataset fit for the size of our model. Thanks to Roboflow Universe, they had a set of annotated
            images that we were able to use to train our model.
          </p>
          <p>
            Since the primary programming language is Python, the many libraries that are used to track, analyze and visualize data include:
            OpenCV, PyTorch, NumPy and Matplotlib.
          </p>
          <p>
            Finally, due to limited access to a powerful gpu, Google Colab is used to train, test and validate the model.
          </p>
        </Prose>
      </ArticleSection>

      <Divider />
      <ArticleSection id="current-stage" title="Current stage">
        <p><i className="text-neutral-600">Updated: March 27 2026</i></p>
        <Prose>
          <p>
            Currently, we have a working MVP. Being able to detect and track keypoints of a barbell and
            visualize this data to display the linearity of its path via video and graph.
          </p>
          <p>We demoed our project at the Canadian Tech Summit and Alchemy.</p>
        </Prose>

        <article className="mt-10 overflow-hidden border border-black/10 bg-white/30">
          <div className="flex items-start justify-between gap-5 p-6">
            <div>
              <p className="text-base text-black">Hanjing Lin</p>
              <p className="mt-1 text-xs text-neutral-600">The Perfect Squat · Project update</p>
            </div>
            <span className="text-xs font-semibold text-[#0a66c2]" aria-label="LinkedIn">
              in
            </span>
          </div>

          <div className="px-6 pb-6 text-base leading-relaxed text-neutral-700">
            <p className="text-xl leading-relaxed text-black">We locked in and it actually worked.</p>
            <p className="mt-4">
              A working computer vision pipeline that detects the barbell,
              tracks its movement, and turns a squat video into a measurable
              bar path. We presented the project, demonstrated the MVP, and
              shared what we learned while building it.
            </p>
          </div>

          <ExpandableImage
            src="/projects/the-perfect-squat/cover.jpg"
            alt="The Perfect Squat team presenting their project poster"
            width={1800}
            height={2400}
            className="max-h-[680px] w-full object-cover object-center"
          />

          <a
            href={linkedInPost}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-t border-black/10 px-6 py-4 text-sm text-neutral-600 transition-colors duration-200 hover:bg-black/[0.02] hover:text-black"
          >
            <span>View the original post on LinkedIn</span>
            <span aria-hidden="true">↗</span>
          </a>
        </article>
      </ArticleSection>
    </ProjectArticle>
  );
}
