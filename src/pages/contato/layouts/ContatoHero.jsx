import OptimizedImage from "../../../components/OptimizedImage";

const PORTRAIT_STYLE = {
    width: "clamp(4.5em, 6.5vw, 8em)",
    height: "clamp(4.5em, 6.5vw, 8em)",
};

function ContatoHero({ title, description }) {
    return (
        <header
            aria-labelledby="contato-hero-title"
            className="mx-auto w-full px-5 pb-10 pt-6 page-container b-md:px-10 b-md:pb-20 b-md:pt-0"
        >
            <div className="flex items-center gap-3 b-md:gap-8">
                <div className="order-2 min-w-0 flex-1 b-md:order-1">
                    <h1
                        id="contato-hero-title"
                        data-route-entrance="title"
                        className="font-space text-[clamp(1.75rem,7vw,2.25rem)] font-semibold leading-[0.98] tracking-tight text-ivory b-md:text-7xl"
                    >
                        {title}
                    </h1>

                    <p
                        data-route-entrance="description"
                        className="mt-5 max-w-2xl text-sm leading-6 text-steel b-md:mt-7 b-md:text-base b-md:leading-7"
                    >
                        {description}
                    </p>
                </div>

                <div
                    id="contato-hero-portrait"
                    data-route-entrance="visual"
                    className="order-1 shrink-0 overflow-hidden rounded-full border border-graphite bg-carbon b-md:mr-75 b-md:order-2"
                    style={PORTRAIT_STYLE}
                >
                    <OptimizedImage
                        src="/_optimized/hero/euNvEnvt-320.webp"
                        srcSet="/_optimized/hero/euNvEnvt-320.webp 320w, /_optimized/hero/euNvEnvt-640.webp 640w"
                        sizes="128px"
                        alt="Retrato de Kleber Gonçalves"
                        width={1120}
                        height={928}
                        loading="eager"
                        decoding="async"
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover object-top"
                    />
                </div>
            </div>
        </header>
    );
}

export default ContatoHero;
