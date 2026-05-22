import type { Metadata } from "next";
import { Contacts, DotsDivider, Layout } from "@/components/shared";
import { ListHero, VacanciesList } from "@/components/vacancies";

export const metadata: Metadata = {
  title: "Vacancies",
  description: "Vacancies",
};

export default function VacanciesPage() {
  return (
    <Layout>
      <ListHero />
      <DotsDivider />
      <VacanciesList />
      <Contacts />
    </Layout>
  );
}
