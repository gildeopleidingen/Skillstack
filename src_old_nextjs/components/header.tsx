import Link from "next/link"
import Image from 'next/image'
import { ThemeToggle } from "@/components/ui/theme-toggle"
import Logo from "./logo"

export default function Header({ user }) {
        return (
                <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/80 backdrop-blur-md">
                        <nav
                          aria-label="Main navigation"
                          className="container mx-auto flex items-center justify-between"
                        >
                                  <div className="hidden sm:block">
                                    <Logo />
                                  </div>

                                  <div className="flex items-center gap-3">
                                        <Image
                                                src={user.image}
                                                width={50}
                                                height={50}
                                                alt={`${user.name}'s profile picture`}
                                                className="rounded-full"
                                        />
                                        <span>{user.name}</span>
                                        <ThemeToggle />
                                  </div>
                        </nav>
                </header>
        )
}
