'use client';

import dynamic from 'next/dynamic';

const Navbar = dynamic(() => import('@/components/ui/Navbar'), { ssr: false });
const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), { ssr: false });
const Preloader = dynamic(() => import('@/components/ui/Preloader'), { ssr: false });
const BackToTop = dynamic(() => import('@/components/ui/BackToTop'), { ssr: false });

export default function ClientProviders() {
    return (
        <>
            <Preloader />
            <CustomCursor />
            <BackToTop />
            <Navbar />
        </>
    );
}
