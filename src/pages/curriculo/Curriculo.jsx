import { useEffect } from "react";
import InteriorPageLayout from "../../layouts/InteriorPageLayout";
import CurriculoConteudo from "./layouts/CurriculoConteudo";

function Curriculo({
    entranceKey = 0,
    isRouteTransitioning = false,
    onRouteReady,
    onRouteNavigationElementChange,
}) {
    useEffect(() => {
        onRouteReady?.("/curriculo");
    }, [onRouteReady]);

    return (
        <InteriorPageLayout
            title="Currículo e Certificações"
            description="Minha formação em desenvolvimento web, os módulos que venho concluindo e os projetos práticos que fazem parte da minha evolução profissional."
            entranceKey={entranceKey}
            isRouteTransitioning={isRouteTransitioning}
            onRouteNavigationElementChange={onRouteNavigationElementChange}
        >
            <CurriculoConteudo />
        </InteriorPageLayout>
    );
}

export default Curriculo;
