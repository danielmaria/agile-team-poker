import { fireEvent, render, screen } from "@testing-library/react";
import PlayerMenu from "../components/PlayerMenu";
import { detectLanguage, LanguageProvider, languages } from ".";

beforeEach(() => localStorage.clear());

test("follows the saved choice, then the browser, then English", () => {
  expect(detectLanguage("de", ["es-ES"])).toBe("de");
  expect(detectLanguage(null, ["fr-FR", "nl-BE"])).toBe("nl");
  expect(detectLanguage(null, ["pt-PT"])).toBe("pt-BR");
  expect(detectLanguage("xx", ["fr"])).toBe("en");
});

test("every language has the same help pages", () => {
  const shape = (pages: { text: string[] }[]) =>
    pages.map((page) => page.text.length);
  Object.values(languages).forEach(({ messages }) =>
    expect(shape(messages.help.pages)).toEqual(
      shape(languages.en.messages.help.pages)
    )
  );
});

test("changes the language from the menu and remembers it", () => {
  const view = () =>
    render(
      <LanguageProvider>
        <PlayerMenu />
      </LanguageProvider>
    );
  const { unmount } = view();
  fireEvent.click(screen.getByRole("button", { name: "Menu" }));
  fireEvent.change(screen.getByLabelText("Language"), {
    target: { value: "de" },
  });
  expect(screen.getByText("Spielregeln")).toBeInTheDocument();
  expect(document.documentElement.lang).toBe("de");

  unmount();
  view();
  fireEvent.click(screen.getByRole("button", { name: "Menü" }));
  expect(screen.getByLabelText("Sprache")).toHaveValue("de");
});
