import { Gifts } from "@/components/home/Gifts";
import { Hero } from "@/components/home/Hero";
import { HowToBuy } from "@/components/home/HowToBuy";
import { IntroSplash } from "@/components/home/IntroSplash";
import { ProductRail } from "@/components/home/ProductRail";
import { Banner, Categories, Statement } from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <IntroSplash />
      <Hero />
      <ProductRail />
      <Categories />
      <HowToBuy />
      <Gifts />
      <Banner />
      <Statement />
    </>
  );
}
