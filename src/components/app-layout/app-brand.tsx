import { Link } from 'react-router';

// import logoMark from '@/assets/brand/logo-mark-dark.webp';
// import wordmark from '@/assets/brand/wordmark-lime.webp';
import logoMark from '@/assets/brand/logo-mark.webp';
import wordmark from '@/assets/brand/wordmark.svg'
import { paths } from '@/config/paths';

/** The top-left corner: the logo on a lime tile, and the MIE RIDE wordmark next to it. */
export function AppBrand() {
  return (
    <Link
      to={paths.root}
      aria-label="MieRide admin: start page"
      className="flex h-15 w-15 shrink-0 items-center gap-5 border-r border-b border-[#6B6B6B] px-2.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent md:w-60"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-accent">
        <img src={logoMark} alt="" className="h-7 w-auto" />
      </span>
      <img src={wordmark} alt="" className="hidden h-auto w-38 md:block" />
    </Link>
  );
}
