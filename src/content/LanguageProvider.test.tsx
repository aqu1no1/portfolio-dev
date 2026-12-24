import { afterEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { LanguageProvider, L, T, resolveText, useLanguage } from "./LanguageProvider";

function Toggle() {
  const { setLang } = useLanguage();
  return (
    <button type="button" onClick={() => setLang("pt")}>
      pt
    </button>
  );
}

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("LanguageProvider", () => {
  it("defaults to English and switches to Portuguese, persisting the choice", () => {
    render(
      <LanguageProvider>
        <span>
          <T k="btnWork" />
        </span>
        <span>
          <L value={{ en: "Hello", pt: "Olá" }} />
        </span>
        <Toggle />
      </LanguageProvider>,
    );
    expect(screen.getByText("See my work")).toBeTruthy();
    expect(screen.getByText("Hello")).toBeTruthy();

    act(() => screen.getByRole("button").click());

    expect(screen.getByText("Ver meus projetos")).toBeTruthy();
    expect(screen.getByText("Olá")).toBeTruthy();
    expect(localStorage.getItem("lang")).toBe("pt");
    expect(document.documentElement.lang).toBe("pt-BR");
  });

  it("resolves plain strings and localized pairs", () => {
    expect(resolveText("NestJS", "pt")).toBe("NestJS");
    expect(resolveText({ en: "Built", pt: "Feitos" }, "pt")).toBe("Feitos");
  });
});
