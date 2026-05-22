import { Layout, Contacts, DotsDivider } from "@/components/shared";
import {
  ClientsReviews,
  Hero,
  MarketingFormats,
  Metrics,
  OurMission,
  ParallaxOutro,
  WhyChooseUs,
} from "@/components/home";

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <Metrics />
      <DotsDivider />
      <MarketingFormats />
      <DotsDivider />
      <OurMission />
      <DotsDivider />
      <WhyChooseUs />
      <DotsDivider />
      <ClientsReviews />
      <DotsDivider />
      <ParallaxOutro />
      <Contacts />
    </Layout>
  );
}
