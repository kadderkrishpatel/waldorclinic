import type { Metadata } from "next";
import {
  Benefits,
  CocktailMenu,
  Faq,
  FindCocktail,
  Introduction,
  MicroneedlingHero,
  Myths,
  SuccessStories,
  Team,
  WhyRightFit,
} from "@/src/components/sections/treatments/microneedling";
// Existing trust bar (1000+ clients, 4.9 Google, 15+ years), reused as is.
import { ServiceStats } from "@/src/components/sections/treatments/hydra-glass";
import ServiceSchema from "@/src/components/seo/ServiceSchema";
import {
  cocktailCollections,
  microneedlingPageMeta,
} from "@/src/components/sections/treatments/microneedling/Microneedling.data";

export const metadata: Metadata = {
  title: microneedlingPageMeta.title,
  description: microneedlingPageMeta.description,
  alternates: { canonical: microneedlingPageMeta.path },
};

// One Service offer per treatment on the menu, with name and GBP price.
const offers = cocktailCollections.flatMap((collection) =>
  collection.groups.flatMap((group) =>
    group.rows.map((row) => ({
      name: row.title,
      price: row.price,
      description: row.description,
    })),
  ),
);

/**
 * /treatments/microneedling
 *
 * Hidden until the client sends microneedling photos:
 *  - Before & After slider  -> add `<BeforeAfter />` with microneedling results
 * (Success Stories now uses the client's 5 real microneedling reviews.)
 *
 * Removed on request (components still exist in the microneedling folder):
 * "How your session is built" (SessionSteps), "Complimentary in Every Session"
 * (IncludedStrip), "For Hair and Scalp" (ScalpBlock) and the custom
 * "Ready for Your Cocktail?" footer CTA (microneedlingFooterCTA).
 */
export default function MicroneedlingPage() {
  return (
    <>
      <ServiceSchema
        name="WALDOR Microneedling Cocktail Menu"
        description={microneedlingPageMeta.description}
        offers={offers}
      />
      <MicroneedlingHero />
      <Introduction />
      <CocktailMenu />
      <Myths />
      <FindCocktail />
      <ServiceStats />
      <WhyRightFit />
      <Benefits />
      <Team />
      <SuccessStories />
      <Faq />
    </>
  );
}
