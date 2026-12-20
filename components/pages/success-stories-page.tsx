"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, HeartHandshake, MessageCircle } from "lucide-react";

import { PatientSuccessStories } from "@/components/sections/patient-success-stories";
import { homepagePatientVideo } from "@/lib/data/patient-videos";
import { easeOutExpo } from "@/lib/motion";
import { siteConfig } from "@/lib/site-config";

export function SuccessStoriesPageContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8">
        <div className="container-wide">
          <div className="section-frame p-6 sm:p-8 lg:p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOutExpo }}
              className="text-center"
            >
              <span className="section-kicker">Patient Stories</span>
              <h1 className="mt-5 font-display text-3xl font-bold tracking-[-0.035em] text-[#0B1F4D] sm:text-5xl lg:text-6xl">
                Patient Stories, Shared With Permission
              </h1>
              <p className="mt-5 body-lg mx-auto max-w-3xl">
                We only publish a patient&apos;s story when the patient or family
                has agreed to share it. Written patient stories are being
                collected and will appear here soon — we do not publish
                sample or placeholder testimonials.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <PatientSuccessStories
        stories={[]}
        featuredVideo={homepagePatientVideo}
        eyebrow="Video Patient Review"
        title="An Uzbekistan patient’s treatment journey in India"
        description="Watch a published MedPobeda Group patient review about travelling from Uzbekistan to India for medical treatment."
      />

      {/* Honest coming-soon state */}
      <section className="section-shell-compact pt-0">
        <div className="container-wide">
          <div className="mx-auto max-w-3xl rounded-[1.5rem] border border-[#D6E8FF] bg-white/90 p-8 text-center shadow-[0_18px_48px_rgba(7,27,58,0.06)] sm:p-12">
            <HeartHandshake className="mx-auto h-10 w-10 text-[#1D4ED8]" />
            <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-[#0B1F4D] sm:text-3xl">
              More patient stories coming soon
            </h2>
            <p className="mt-4 body-lg mx-auto max-w-2xl">
              If MedPobeda Group coordinated your treatment in India and you
              would like to share your experience, we would be grateful to
              hear from you. Your story will only be published with your
              clear permission, and your contact details will never be shared.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-700 to-blue-600 px-8 py-4 text-sm font-bold text-white shadow-[0_18px_48px_rgba(29,78,216,0.24)] transition hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Share Your Experience
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6E8FF] bg-white px-8 py-4 text-sm font-bold text-[#0B1F4D] shadow-sm transition hover:-translate-y-0.5"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-shell-compact">
        <div className="container-wide">
          <div className="section-frame-accent p-6 sm:p-8 lg:p-10 text-center">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0B1F4D] sm:text-4xl">
              Planning Treatment in India?
            </h2>
            <p className="mt-4 body-lg mx-auto max-w-2xl">
              Send us your medical reports and our Tashkent team will
              coordinate a specialist opinion and treatment estimate from
              leading hospitals in India.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/international-patient-care"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-700 to-blue-600 px-8 py-4 text-sm font-bold text-white shadow-[0_18px_48px_rgba(29,78,216,0.24)] transition hover:-translate-y-0.5"
              >
                Start Your Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6E8FF] bg-white px-8 py-4 text-sm font-bold text-[#0B1F4D] shadow-sm transition hover:-translate-y-0.5"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
