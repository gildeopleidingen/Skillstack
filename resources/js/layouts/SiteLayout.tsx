import Header from '@/components/header';
import Footer from '@/components/footer';

export default function SiteLayout({ children, user }) {
        return (
                <div className="flex min-h-dvh flex-col">
                        <Header user={user} />
                                <main className="flex-1 pt-8">{children}</main>
                        <Footer />
                </div>
        );
}
