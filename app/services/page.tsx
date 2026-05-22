import type { Metadata } from "next";
import { Contacts, DotsDivider, Layout } from "@/components/shared";
import { Services, Hero } from "@/components/services";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Our Services",
};

export default function ServicesPage() {
  return (
    <Layout>
      <Hero />
      <DotsDivider />
      <Services />
      <DotsDivider />
      <Contacts />
    </Layout>
  );
}
