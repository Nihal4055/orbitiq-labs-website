import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { seo } from "@/school/lib/seo";
import { programmeBySlug, LEGACY_PROGRAMME_SLUGS } from "@/school/content/programmes";
import { ComputingAIPage } from "@/school/programmes/P02ComputingAI";
import { LaunchpadAIDSPage } from "@/school/programmes/P03LaunchpadAIDS";
import { LaunchpadCSPage } from "@/school/programmes/P04LaunchpadCS";
import { AppliedAIPage } from "@/school/programmes/P05AppliedAI";
import { DataScienceBAPage } from "@/school/programmes/P06DataScienceBA";
import { BusinessTechPage } from "@/school/programmes/P07BusinessTech";
import { BioCompLifePage } from "@/school/programmes/P08BioCompLife";
import { AIResearchPage } from "@/school/programmes/P09AIResearch";
import { CompBioBiomedPage } from "@/school/programmes/P10CompBioBiomed";
import { ExecAILeadershipPage } from "@/school/programmes/P11ExecAILeadership";
import { AIEngineeringPage } from "@/school/programmes/P12AIEngineering";
import { DataDecisionPage } from "@/school/programmes/P13DataDecision";
import { BusinessEconFintechPage } from "@/school/programmes/P14BusinessEconFintech";
import { ProductManagementAIPage } from "@/school/programmes/P15ProductManagementAI";
import { BrochureSection } from "@/school/components/Brochure";
import { LegacyProgrammePage } from "@/school/components/programme/LegacyProgrammePage";
import { ScienceInnovationPage } from "@/school/programmes/P01ScienceInnovation";

export const Route = createFileRoute("/school/programmes/$slug")({
  loader: ({ params }) => {
    const p = programmeBySlug(params.slug);
    if (!p) {
      const moved = LEGACY_PROGRAMME_SLUGS[params.slug];
      if (moved) throw redirect({ to: "/school/programmes/$slug", params: { slug: moved } });
      throw notFound();
    }
    return { slug: p.slug };
  },
  head: ({ loaderData }) => {
    const p = loaderData ? programmeBySlug(loaderData.slug) : undefined;
    return p
      ? seo(p.title, `${p.short} ${p.overview[0]}`, `/programmes/${p.slug}`)
      : seo("Programme", "");
  },
  component: ProgrammePage,
});

/**
 * Every programme has its own dedicated page in src/school/programmes/, with its
 * own sections and stylesheet. Programmes not yet rebuilt use the original page.
 */
const DEDICATED: Record<string, ComponentType> = {
  "launchpad-business-economics-financial-technology": BusinessEconFintechPage,
  "pg-product-management-ai": ProductManagementAIPage,
  "prof-data-analytics-decision-intelligence": DataDecisionPage,
  "prof-ai-engineering-application-development": AIEngineeringPage,
  "exec-ai-leadership-digital-transformation": ExecAILeadershipPage,
  "research-computational-biology-biomedical-data-science": CompBioBiomedPage,
  "research-ai-for-scientific-research": AIResearchPage,
  "up-biotechnology-computational-life-sciences": BioCompLifePage,
  "up-business-technology-management": BusinessTechPage,
  "up-data-science-business-analytics": DataScienceBAPage,
  "up-applied-artificial-intelligence": AppliedAIPage,
  "launchpad-computer-science-software-development": LaunchpadCSPage,
  "launchpad-artificial-intelligence-data-science": LaunchpadAIDSPage,
  "futurelab-computing-artificial-intelligence": ComputingAIPage,
  "futurelab-science-technology-innovation": ScienceInnovationPage,
};

function ProgrammePage() {
  const { slug } = Route.useLoaderData();
  const Page = DEDICATED[slug];
  return (
    <>
      {Page ? <Page /> : <LegacyProgrammePage slug={slug} />}
      <BrochureSection slug={slug} />
    </>
  );
}
