import { HomeHelixHero } from "@/components/home-helix-hero";
import { HomeStatsBand } from "@/components/home-stats-band";
import { HomeNetworkStory } from "@/components/home-network-story";
import { HomeExamplesStack } from "@/components/home-examples-stack";
import { SelectedWork } from "@/components/selected-work";

export default function Home() {
  return <>
    <HomeHelixHero />
    <HomeStatsBand />
    <SelectedWork onHome />
    <HomeNetworkStory />
    <HomeExamplesStack />
  </>;
}
