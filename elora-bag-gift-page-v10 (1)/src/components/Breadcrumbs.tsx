import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';

interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: {items: Crumb[];}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted">
        {items.map((c, i) =>
        <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRightIcon className="h-3.5 w-3.5" aria-hidden="true" />}
            {c.to ?
          <Link to={c.to} className="hover:text-terracotta">
                {c.label}
              </Link> :

          <span aria-current="page" className="font-medium text-cocoa">
                {c.label}
              </span>
          }
          </li>
        )}
      </ol>
    </nav>);

}