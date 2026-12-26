import { React as ReactIcon } from "@thesvg/react";
import { TailwindCss as TailwindCssIcon } from "@thesvg/react";
import { Nodejs as NodejsIcon } from "@thesvg/react";
import { Gsap as GsapIcon } from "@thesvg/react";
import { Typescript as TypescriptIcon } from "@thesvg/react";
import { Supabase as SupabaseIcon } from "@thesvg/react";
import { GcpApi as ApiIcon } from "@thesvg/react";
import { Html5 as HTMLIcon } from "@thesvg/react";
import { CssNew as CssNewIcon } from "@thesvg/react";
import { Cookiecutter as CookiecutterIcon } from "@thesvg/react";
import { Axios as AxiosIcon } from "@thesvg/react";
import { Javascript as JavascriptIcon } from "@thesvg/react";

export const tecnologias = {
    React: {
        nome: "React",
        icone: ReactIcon,
        bg: "bg-cyan-500/10",
        border: "border-cyan-400/20",
        hoverBorder: "group-hover:border-cyan-400",
        text: "text-cyan-300",
        hoverText: "group-hover:text-cyan-300",
        icon: "text-cyan-300",
    },

    "Node.js": {
        nome: "Node.js",
        icone: NodejsIcon,
        bg: "bg-green-500/10",
        border: "border-green-400/20",
        hoverBorder: "group-hover:border-green-400",
        text: "text-green-300",
        hoverText: "group-hover:text-green-300",
        icon: "text-green-300 ",
    },

    Javascript: {
        nome: "JavaScript",
        icone: JavascriptIcon,
        bg: "bg-sky-500/10",
        border: "border-sky-400/20",
        hoverBorder: "group-hover:border-sky-400",
        text: "text-sky-300",
        hoverText: "group-hover:text-sky-300",
        icon: "text-sky-300",
    },



    Tailwind: {
        nome: "Tailwind",
        icone: TailwindCssIcon,
        bg: "bg-sky-500/10",
        border: "border-sky-400/20",
        hoverBorder: "group-hover:border-sky-400",
        text: "text-sky-300",
        hoverText: "group-hover:text-sky-300",
        icon: "text-sky-300",
    },

    GSAP: {
        nome: "GSAP",
        icone: GsapIcon,
        bg: "bg-green-500/10",
        border: "border-green-400/20",
        hoverBorder: "group-hover:border-green-400",
        text: "text-green-300",
        hoverText: "group-hover:text-green-300",
        icon: "text-green-300",
    },

    Supabase: {
        nome: "Supabase",
        icone: SupabaseIcon,
        bg: "bg-emerald-500/10",
        border: "border-emerald-400/20",
        hoverBorder: "group-hover:border-emerald-400",
        text: "text-emerald-300",
        hoverText: "group-hover:text-emerald-300",
        icon: "text-emerald-300",
    },

    TypeScript: {
        nome: "TypeScript",
        icone: TypescriptIcon,
        bg: "bg-blue-500/10",
        border: "border-blue-400/20",
        hoverBorder: "group-hover:border-blue-400",
        text: "text-blue-300",
        hoverText: "group-hover:text-blue-300",
        icon: "text-blue-300 ",
    },

    API: {
        nome: "API",
        icone: ApiIcon,
        bg: "bg-violet-500/10",
        border: "border-violet-400/20",
        hoverBorder: "group-hover:border-violet-400",
        text: "text-violet-300",
        hoverText: "group-hover:text-violet-300",
        icon: "text-violet-300 ",
    },

    HTML: {
        nome: "HTML",
        icone: HTMLIcon,
        bg: "bg-orange-500/10",
        border: "border-orange-400/20",
        hoverBorder: "group-hover:border-orange-400",
        text: "text-orange-300",
        hoverText: "group-hover:text-orange-300",
        icon: "text-orange-300",
    },

    CSS: {
        nome: "CSS",
        icone: CssNewIcon,
        bg: "bg-blue-500/10",
        border: "border-blue-400/20",
        hoverBorder: "group-hover:border-blue-400",
        text: "text-blue-300",
        hoverText: "group-hover:text-blue-300",
        icon: "text-blue-300",
    },

    "JS Cookies": {
        nome: "JS Cookies",
        icone: CookiecutterIcon,
        bg: "bg-yellow-500/10",
        border: "border-yellow-400/20",
        hoverBorder: "group-hover:border-yellow-400",
        text: "text-yellow-300",
        hoverText: "group-hover:text-yellow-300",
        icon: "text-yellow-300",
    },

    axios: {
        nome: "Axios",
        icone: AxiosIcon,
        bg: "bg-purple-500/10",
        border: "border-purple-400/20",
        hoverBorder: "group-hover:border-purple-400",
        text: "text-purple-300",
        hoverText: "group-hover:text-purple-300",
        icon: "text-purple-300",
    },
};

// Aliases canônicos usados pelo catálogo compartilhado.
// As chaves antigas permanecem disponíveis para não quebrar outros componentes.
tecnologias.JavaScript = tecnologias.Javascript;
tecnologias["Tailwind CSS"] = {
    ...tecnologias.Tailwind,
    nome: "Tailwind CSS",
};
