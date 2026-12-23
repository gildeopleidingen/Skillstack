import React from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';

import { auth } from "@/auth";


export default async function SiteLayout({children}: {children: React.ReactNode}) {
        const session = await auth();
        return (
                <div className="flex min-h-dvh flex-col">
                      <Header user={session.user} />
                      
                        <main className="flex-1 pt-8">{children}</main>
                      <Footer />
                </div>
        )
}
