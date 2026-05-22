import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { vacancies } from "@/content/vacancies";
import { Layout } from "@/components/shared";
import { ItemHero, Description } from "@/components/vacancies";

export function generateStaticParams() {
  return vacancies.map(({ slug }) => ({ slug }));
}

type VacancyPageProps = {
  params: { slug: string };
};

export function generateMetadata(
  { params }: VacancyPageProps,
  _parent: ResolvingMetadata
): Metadata {
  const { slug } = params;
  const vacancy = vacancies.find((x) => x.slug === slug);

  return {
    title: vacancy?.title || "Not found",
    description: vacancy?.title || "Not found",
  };
}

export default function VacancyPage({ params: { slug } }: VacancyPageProps) {
  const vacancy = vacancies.find((x) => x.slug === slug);
  if (!vacancy) return notFound();

  const { title, heroImage, description } = vacancy;
  return (
    <Layout hasContactsForm={false}>
      <ItemHero image={heroImage} />
      <Description title={title} description={description} />
    </Layout>
  );
}
