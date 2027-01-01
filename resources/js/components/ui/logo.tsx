import { Link } from '@inertiajs/react';

export default function Logo() {
  return (
    <Link href="/" aria-label="SkillStack home">
      <img
        src="/logo_big.png"
        alt="SkillStack"
        width={180}
        height={60}
        fetchPriority="high"
        className="h-auto w-[180px] dark:hidden"
      />
      <img
        src="/logo_big_dark.png"
        alt=""
        aria-hidden="true"
        width={180}
        height={60}
        className="hidden h-auto w-[180px] dark:block"
      />
    </Link>
  );
}
