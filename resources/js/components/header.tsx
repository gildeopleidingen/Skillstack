import Logo from '@/components/ui/logo';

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
          {user?.avatar_url && (
            <img
              src={user.avatar_url}
              width={50}
              height={50}
              alt={`${user.name ?? 'User'}'s profile picture`}
              className="rounded-full"
            />
          )}

          {user?.name && <span>{user.name}</span>}

        </div>
      </nav>
    </header>
  );
}
