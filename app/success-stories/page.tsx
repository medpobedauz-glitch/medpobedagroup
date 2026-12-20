import { Metadata } from "next";
import { Suspense } from "react";

import { SuccessStoriesPageContent } from "@/components/pages/success-stories-page";
import { JsonLd } from "@/components/shared/json-ld";
import { createPatientVideoSchema, homepagePatientVideo } from "@/lib/data/patient-videos";
import { createMetadata } from "@/lib/metadata";
import { createBreadcrumbSchema, createWebPageSchema } from "@/lib/schema";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: "Patient Stories | Treatment Journeys from Central Asia to India",
    description:
      "Patient stories from Uzbekistan and Central Asia, shared with permission, about treatment coordination in India through MedPobeda Group.",
    path: "/success-stories",
    keywords: [
      "medical tourism success stories",
      "patient testimonials India",
      "treatment outcomes India",
      "medical tourism Central Asia",
      "patient reviews Indian hospitals",
      "MedPobeda success stories",
    ],
  });
}

export default function SuccessStoriesPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Success Stories", path: "/success-stories" },
  ]);

  const pageSchema = createWebPageSchema({
    name: "Patient Stories",
    description:
      "Patient stories from Central Asia shared with permission.",
    path: "/success-stories",
    type: "CollectionPage",
  });

  return (
    <>
      <JsonLd data={[breadcrumbSchema, pageSchema, createPatientVideoSchema(homepagePatientVideo)]} />
      <Suspense fallback={null}>
        <SuccessStoriesPageContent />
      </Suspense>
    </>
  );
}
