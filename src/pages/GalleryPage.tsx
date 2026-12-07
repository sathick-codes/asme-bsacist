import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageBanner } from '../components/PageBanner';
import { GalleryGrid } from '../components/GalleryGrid';
import { galleryItems } from '../data/gallery';

export const GalleryPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Gallery"
        description="Categorized media gallery for ASME BSACIST Student Section events, workshops, team photographs, student projects, and campus assets."
      />

      <PageBanner
        code="SECTION 06 // MEDIA GALLERY"
        title="Section Media Gallery"
        description="Browse approved visuals across events, workshops, team, projects, and campus categories. Driven directly by src/data/gallery.ts."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={galleryItems} />

          <div className="mt-12 rounded-sm border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600">
            <strong className="text-[#0B192C]">Photo Intake Guideline:</strong> Before adding
            photographs of students, speakers, or guests, confirm consent to publish, verify high
            resolution, keep original files intact, and ensure no private student contact details
            appear in the frame.
          </div>
        </div>
      </section>
    </>
  );
};
