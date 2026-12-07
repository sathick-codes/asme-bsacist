import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ButtonLink } from '../components/ButtonLink';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Page Not Found (404)"
        description="The requested page could not be found on the ASME BSACIST Student Section website."
      />

      <section className="bg-blueprint-light flex items-center justify-center py-24 sm:py-32 px-4">
        <div className="max-w-lg w-full rounded-sm border border-slate-200 bg-white p-8 sm:p-10 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C8102E]">
            ERR // 404 NOT FOUND
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[#0B192C] sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            The route you requested does not exist or has been moved. Return to the home page or
            browse the Events archive.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink to="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </ButtonLink>
            <ButtonLink to="/events" variant="secondary">
              Explore Events
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
};
