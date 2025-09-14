import { CallToAction, CustomerStorySection, Feature, HeroSection, SupportSection } from "@/templates/landing-page/sections"

export const LandingHome = () => {

    return (

        <article className="flex flex-col gap-10 md:gap-20">
            <HeroSection />
            <Feature />
            <SupportSection />
            <CustomerStorySection />
            <CallToAction />
        </article>
    )
}