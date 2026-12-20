import HeroSection from "../../features/landing/components/HeroSection";
import FeaturesSection from "../../features/landing/components/FeaturesSection";
import WorkflowSection from "../../features/landing/components/WorkflowSection";
import RolesSection from "../../features/landing/components/RolesSection";
import CTASection from "../../features/landing/components/CTASection";

function LandingPage() {
    return (
        <>
            <HeroSection />
            <FeaturesSection />
            <WorkflowSection />
            <RolesSection />
            <CTASection />
        </>
    );
}

export default LandingPage;
