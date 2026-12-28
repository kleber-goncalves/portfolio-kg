import DeferredProjects from "./components/DeferredProjects";
import CaseStudiesHighlight from "./components/CaseStudiesHighlight";
import DeferredLayoutSection from "../../components/DeferredLayoutSection";
import HeroSectionTransition from "./layouts/HeroSectionTransition";

function Home({ experienceMode = "full", entranceKey = 0, isRouteTransitioning = false, onMenuVisibilityChange, onRouteReady }) {
    return (
        <>
            <main id="main-content" tabIndex={-1} className="w-full outline-none">
                <HeroSectionTransition
                    experienceMode={experienceMode}
                    entranceKey={entranceKey}
                    isRouteTransitioning={isRouteTransitioning}
                    onMenuVisibilityChange={onMenuVisibilityChange}
                    onRouteReady={onRouteReady}
                />
                <DeferredProjects experienceMode={experienceMode} />
                <CaseStudiesHighlight />
            </main>

            <DeferredLayoutSection section="footer" />
        </>
    );
}

export default Home;
