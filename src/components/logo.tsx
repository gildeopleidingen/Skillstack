import Link from 'next/link'
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" aria-label="SkillStack home">
      <Image
        src="/logo_big.png"
        alt="SkillStack"
        width={180}
        height={60}
        priority
        className="h-auto w-[180px] dark:hidden"
      />
      <Image
        src="/logo_big_dark.png"
        alt=""
        aria-hidden="true"
        width={180}
        height={60}
        priority
        className="hidden h-auto w-[180px] dark:block"
      />
    </Link>
  )
}