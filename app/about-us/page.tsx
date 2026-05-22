import type { Metadata } from "next";
import { Contacts, DotsDivider, Layout } from "@/components/shared";
import { About, Gallery, Hero, WhatWeDo } from "@/components/about";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Us",
};

export default function AboutPage() {
  return (
    <Layout>
      <Hero />
      <DotsDivider />
      <About />
      <DotsDivider />
      <Gallery />
      <WhatWeDo />
      <DotsDivider />
      <Contacts />
    </Layout>
  );
}
