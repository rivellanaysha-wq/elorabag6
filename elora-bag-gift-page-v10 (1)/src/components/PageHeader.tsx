import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';

interface PageHeaderProps {
  title: string;
  description?: string;
  crumbs: {label: string;to?: string;}[];
  children?: React.ReactNode;
}

export function PageHeader({ title, description, crumbs, children }: PageHeaderProps) {
  return (
    <header className="border-b border-cocoa/10 bg-cream-deep/50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 font-display text-4xl font-bold text-terracotta sm:text-5xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-base text-cocoa/80">{description}</p>}
        {children}
      </div>
    </header>);

}