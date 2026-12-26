import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const VALID_ENDPOINT = "https://usebasin.com/f/testForm_123";

vi.mock("../../../layouts/InteriorPageLayout", async () => {
    const { createElement: h } = await import("react");

    return {
        default: ({ children, title }) => h(
            "main",
            null,
            h("h1", null, title),
            children,
        ),
    };
});

let container;
let root;

function setField(name, value) {
    const field = container.querySelector(`[name="${name}"]`);
    if (!field) throw new Error(`Campo não encontrado: ${name}`);
    field.value = value;
}

async function changeField(name, value) {
    const field = container.querySelector(`[name="${name}"]`);
    if (!field) throw new Error(`Campo não encontrado: ${name}`);

    const valueSetter = Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(field),
        "value",
    )?.set;

    if (valueSetter) {
        valueSetter.call(field, value);
    } else {
        field.value = value;
    }

    await act(async () => {
        field.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

async function blurField(name) {
    const field = container.querySelector(`[name="${name}"]`);
    if (!field) throw new Error(`Campo não encontrado: ${name}`);

    await act(async () => {
        field.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    });
}

function fillValidForm() {
    setField("nome", "Kleber Gonçalves");
    setField("email", "kleber@example.com");
    setField("assunto", "Contato de teste");
    setField("mensagem", "Mensagem válida para testar o envio.");
}

async function submitForm() {
    await act(async () => {
        container.querySelector("form").dispatchEvent(
            new Event("submit", { bubbles: true, cancelable: true }),
        );
    });
}

function successResponse() {
    return {
        ok: true,
        json: vi.fn().mockResolvedValue({ success: true }),
    };
}

beforeEach(async () => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    vi.stubEnv("VITE_BASIN_FORM_ENDPOINT", VALID_ENDPOINT);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(successResponse()));

    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    const { default: Contato } = await import("../Contato.jsx");
    await act(async () => {
        root.render(createElement(Contato));
    });
});

afterEach(async () => {
    if (root) {
        await act(async () => root.unmount());
    }

    container?.remove();
    root = null;
    container = null;
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("Contato", () => {
    it("começa habilitado, desabilita enquanto o formulário está inválido e reabilita quando todos os campos são válidos", async () => {
        const submitButton = container.querySelector('button[type="submit"]');

        expect(submitButton.disabled).toBe(false);
        expect(submitButton.getAttribute("aria-busy")).toBe("false");
        expect(submitButton.classList.contains("contact-send-button")).toBe(true);
        expect(submitButton.querySelector(".contact-send-button__fill")?.getAttribute("aria-hidden")).toBe("true");
        expect(submitButton.querySelector(".contact-send-button__border")?.getAttribute("aria-hidden")).toBe("true");
        expect(submitButton.querySelector(".contact-send-button__icon-wrapper")).not.toBeNull();
        expect(submitButton.querySelector(".contact-send-button__icon")?.getAttribute("aria-hidden")).toBe("true");
        expect(submitButton.querySelector(".contact-send-button__label")?.textContent)
            .toContain("Enviar mensagem");
        expect(submitButton.hasAttribute("data-ui-sfx-hover")).toBe(true);

        await changeField("nome", "K");
        expect(submitButton.disabled).toBe(true);
        expect(submitButton.textContent).toContain("Complete os campos obrigatórios");
        expect(container.textContent).toContain(
            "Preencha todos os campos corretamente para habilitar o envio.",
        );

        await changeField("nome", "Kleber Gonçalves");
        await changeField("email", "kleber@example.com");
        await changeField("assunto", "Oportunidade");
        await changeField("mensagem", "Mensagem válida para testar o envio.");

        expect(submitButton.disabled).toBe(false);
        expect(submitButton.textContent).toContain("Enviar mensagem");

        await changeField("email", "email-invalido");
        expect(submitButton.disabled).toBe(true);

        await changeField("email", "kleber@example.com");
        expect(submitButton.disabled).toBe(false);
    });

    it("usa os links magnéticos compartilhados com o Footer para GitHub e LinkedIn", () => {
        const github = container.querySelector('a[href="https://github.com/kleber-goncalves"]');
        const linkedin = container.querySelector('a[href="https://www.linkedin.com/in/kleber-goncalve-s/"]');

        expect(github).not.toBeNull();
        expect(linkedin).not.toBeNull();

        [github, linkedin].forEach((link) => {
            expect(link.getAttribute("target")).toBe("_blank");
            expect(link.getAttribute("rel")).toContain("noopener");
            expect(link.getAttribute("rel")).toContain("noreferrer");
            expect(link.hasAttribute("data-ui-sfx-hover")).toBe(true);
            expect(link.className).toContain("inline-flex");
            expect(link.querySelector("svg")).not.toBeNull();
        });

        expect(github.textContent).toContain("GitHub");
        expect(linkedin.textContent).toContain("LinkedIn");
    });

    it("preserva a validação nativa do navegador nos campos", () => {
        expect(container.querySelector('[name="nome"]').required).toBe(true);
        expect(container.querySelector('[name="nome"]').minLength).toBe(2);
        expect(container.querySelector('[name="nome"]').maxLength).toBe(100);
        expect(container.querySelector('[name="email"]').type).toBe("email");
        expect(container.querySelector('[name="email"]').required).toBe(true);
        expect(container.querySelector('[name="email"]').maxLength).toBe(254);
        expect(container.querySelector('[name="assunto"]').minLength).toBe(3);
        expect(container.querySelector('[name="assunto"]').maxLength).toBe(120);
        expect(container.querySelector('[name="mensagem"]').minLength).toBe(10);
        expect(container.querySelector('[name="mensagem"]').maxLength).toBe(4000);
    });

    it("organiza os quatro campos em linhas numeradas, com divisórias horizontais e inputs sem caixa", () => {
        const form = container.querySelector("form");
        const fields = [...container.querySelectorAll(".contact-form-field")];

        expect(form.classList.contains("border-t")).toBe(true);
        expect(fields).toHaveLength(4);
        expect(fields.map((field) => (
            field.querySelector('span[aria-hidden="true"]')?.textContent.trim()
        ))).toEqual(["01", "02", "03", "04"]);

        expect(fields.map((field) => (
            field.querySelector("label")?.textContent.replace("*", "").trim()
        ))).toEqual([
            "Qual é o seu nome?",
            "Qual é o seu e-mail?",
            "Qual é o assunto da mensagem?",
            "Como posso ajudar você?",
        ]);

        fields.forEach((field) => {
            expect(field.classList.contains("border-b")).toBe(true);
            expect(field.classList.contains("border-l")).toBe(false);
            expect(field.classList.contains("border-r")).toBe(false);
            expect(field.classList.contains("focus-within:border-bronze")).toBe(true);
        });

        container.querySelectorAll('input:not([type="hidden"]), textarea').forEach((field) => {
            expect(field.classList.contains("border-0")).toBe(true);
            expect(field.classList.contains("bg-transparent")).toBe(true);
            expect(field.classList.contains("focus:outline-none")).toBe(true);
            expect(field.classList.contains("focus-visible:outline-none")).toBe(true);
            expect(field.className).not.toContain("focus-visible:outline-2");
        });
    });

    it("valida o campo ao perder o foco e limpa o erro quando corrigido", async () => {
        setField("nome", "K");

        await blurField("nome");

        const nameField = container.querySelector('[name="nome"]');
        expect(nameField.getAttribute("aria-invalid")).toBe("true");
        expect(container.textContent).toContain(
            "Informe um nome com pelo menos 2 caracteres.",
        );

        setField("nome", "Kleber Gonçalves");
        await blurField("nome");

        expect(nameField.getAttribute("aria-invalid")).toBeNull();
        expect(container.textContent).not.toContain(
            "Informe um nome com pelo menos 2 caracteres.",
        );
    });

    it("não envia dados inválidos e anuncia o erro do campo", async () => {
        fillValidForm();
        setField("nome", "  ");

        await submitForm();

        expect(globalThis.fetch).not.toHaveBeenCalled();
        expect(container.querySelector('[name="nome"]').getAttribute("aria-invalid")).toBe("true");
        expect(container.textContent).toContain("Informe um nome com pelo menos 2 caracteres.");
    });

    it("envia os valores normalizados com as chaves esperadas pelo Basin", async () => {
        fillValidForm();
        setField("nome", "  Kleber Gonçalves  ");
        setField("email", "  kleber@example.com  ");
        setField("assunto", "  Projeto novo  ");
        setField("mensagem", "  Podemos conversar sobre uma oportunidade?  ");

        await submitForm();

        expect(globalThis.fetch).toHaveBeenCalledOnce();
        const [endpoint, options] = globalThis.fetch.mock.calls[0];
        expect(endpoint).toBe(VALID_ENDPOINT);
        expect(options.method).toBe("POST");
        expect(options.headers).toEqual({ Accept: "application/json" });
        expect(options.body.get("nome")).toBe("Kleber Gonçalves");
        expect(options.body.get("email")).toBe("kleber@example.com");
        expect(options.body.get("assunto")).toBe("Projeto novo");
        expect(options.body.get("mensagem")).toBe("Podemos conversar sobre uma oportunidade?");
        expect(options.body.get("origem")).toBe("KLEBER DEV — página de contato");
        const successToast = document.body.querySelector('[data-contact-toast="success"]');
        expect(successToast).not.toBeNull();
        expect(successToast.getAttribute("role")).toBe("status");
        expect(successToast.className).toContain("border-success/40");
        expect(successToast.querySelector("svg")?.classList.contains("text-success")).toBe(true);
        expect(successToast.textContent).toContain("Mensagem enviada com sucesso");
        expect(successToast.textContent).toContain("Obrigado pelo contato!");
        expect(container.querySelector('[name="nome"]').value).toBe("");
    });

    it("permite uma nova tentativa após um envio bem-sucedido", async () => {
        globalThis.fetch
            .mockResolvedValueOnce(successResponse())
            .mockResolvedValueOnce({
                ok: false,
                json: vi.fn().mockResolvedValue({ success: false }),
            });

        fillValidForm();
        await submitForm();

        expect(globalThis.fetch).toHaveBeenCalledOnce();
        expect(document.body.querySelector('[data-contact-toast="success"]')).not.toBeNull();

        ["nome", "email", "assunto", "mensagem"].forEach((name) => {
            expect(container.querySelector(`[name="${name}"]`).value).toBe("");
        });

        await changeField("nome", "Nova tentativa");
        await changeField("email", "nova.tentativa@example.com");
        await changeField("assunto", "Segundo envio");
        await changeField("mensagem", "Esta é uma segunda tentativa válida para o formulário.");

        const submitButton = container.querySelector('button[type="submit"]');
        expect(submitButton.disabled).toBe(false);

        await submitForm();

        expect(globalThis.fetch).toHaveBeenCalledTimes(2);
        const secondRequest = globalThis.fetch.mock.calls[1][1];
        expect(secondRequest.method).toBe("POST");
        expect(secondRequest.body.get("nome")).toBe("Nova tentativa");
        expect(secondRequest.body.get("email")).toBe("nova.tentativa@example.com");

        const errorToast = document.body.querySelector('[data-contact-toast="error"]');
        expect(errorToast).not.toBeNull();
        expect(errorToast.getAttribute("role")).toBe("alert");
        expect(errorToast.textContent).toContain("Não foi possível enviar a mensagem agora.");
    });

    it("mostra uma mensagem acessível quando a requisição falha", async () => {
        globalThis.fetch.mockRejectedValueOnce(new TypeError("Network error"));
        fillValidForm();

        await submitForm();

        const errorToast = document.body.querySelector('[data-contact-toast="error"]');
        expect(errorToast).not.toBeNull();
        expect(errorToast.getAttribute("role")).toBe("alert");
        expect(errorToast.className).toContain("border-red-300/40");
        expect(errorToast.querySelector("svg")?.classList.contains("text-red-300")).toBe(true);
        expect(errorToast.textContent)
            .toContain("Não foi possível enviar a mensagem agora.");
    });

    it("impede uma segunda requisição enquanto a primeira está pendente", async () => {
        let resolveFetch;
        globalThis.fetch.mockImplementationOnce(() => new Promise((resolve) => {
            resolveFetch = resolve;
        }));
        fillValidForm();

        await submitForm();
        await submitForm();

        expect(globalThis.fetch).toHaveBeenCalledOnce();
        expect(container.querySelector("button[type='submit']").disabled).toBe(true);
        expect(container.querySelector("button[type='submit']").getAttribute("aria-busy")).toBe("true");

        await act(async () => {
            resolveFetch(successResponse());
        });

        expect(document.body.querySelector('[data-contact-toast="success"]')).not.toBeNull();
    });
});
