import type { ReactNode } from 'react';
import { Header } from './Header';
import { CategoryNav } from './CategoryNav';

interface LayoutProps {
    children: ReactNode;
    showCategories?: boolean;
}

export function Layout({ children, showCategories = true }: LayoutProps) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />
            {showCategories && <CategoryNav />}
            <main className="flex-1 w-full max-w-7xl mx-auto p-4 pt-4 pb-24 sm:pb-8">
                {children}
            </main>
        </div>
    );
}
