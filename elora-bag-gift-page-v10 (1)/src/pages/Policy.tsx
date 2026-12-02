import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { policies } from '../data/policies';
import { policyLinks } from '../data/navigation';
import { PageHeader } from '../components/PageHeader';
import { NotFound } from './NotFound';

export function Policy() {
  const { topic = '' } = useParams();
  const policy = policies[topic];
  if (!policy) return <NotFound />;

  return (
    <div>
      <PageHeader title={policy.title} crumbs={[{ label: 'Home', to: '/' }, { label: policy.title }]} />
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[200px_1fr] lg:px-8">
        <nav aria-label="Kebijakan lainnya">
          <ul className="space-y-1">
            {policyLinks.map((l) =>
            <li key={l.to}>
                <Link
                to={l.to}
                className={`block rounded-xl px-3 py-2 text-sm ${l.to.endsWith(topic) ? 'bg-coral-soft font-semibold text-terracotta' : 'text-cocoa hover:bg-white'}`}>
                
                  {l.label}
                </Link>
              </li>
            )}
          </ul>
        </nav>
        <article className="space-y-8">
          {policy.sections.map((s) =>
          <section key={s.heading}>
              <h2 className="font-display text-2xl font-bold text-cocoa">{s.heading}</h2>
              <p className="mt-2 text-sm leading-relaxed text-cocoa/80">{s.body}</p>
            </section>
          )}
        </article>
      </div>
    </div>);

}