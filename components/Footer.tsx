import ViewCount from '@/components/ViewCount';
import { contactLinks } from '@/lib/site';

/** Contact links, copyright and the site's view count, on every page. */
export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-black/10 bg-white">
      <div className="site-container flex flex-col gap-3 py-6 text-[15px] text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex items-center gap-6">
          {contactLinks.map(({ label, href, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-black"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div>
          © 2026 Hanjing Lin.
          <ViewCount page="site" reads={false} prefix=" · " />
        </div>
      </div>
    </footer>
  );
}
