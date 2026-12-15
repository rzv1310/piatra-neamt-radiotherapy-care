import { readFileSync } from "node:fs";
import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ContactForm } from "../site/_components/sections/ContactForm";

vi.mock("../site/next/link", () => ({
  default: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("sends only name, phone and consent with the Netlify registration fields", async () => {
  const fetchMock = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", fetchMock);
  const { container } = render(<ContactForm />);
  expect(container.querySelector("form")).toHaveAttribute("id", "programare");
  fireEvent.change(screen.getByLabelText("Nume"), { target: { value: "Test" } });
  fireEvent.change(screen.getByLabelText("Telefon"), { target: { value: "0745000000" } });
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.submit(container.querySelector("form")!);
  await waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
  const [url, options] = fetchMock.mock.calls[0]!;
  expect(url).toBe("/__forms.html");
  const body = new URLSearchParams(options.body);
  expect(Object.fromEntries(body)).toEqual({
    "form-name": "programare", "bot-field": "", nume: "Test", telefon: "0745000000", gdpr: "on",
  });
  const hidden = document.createElement("div");
  hidden.innerHTML = readFileSync("public/__forms.html", "utf8");
  const registered = Array.from(hidden.querySelectorAll("form [name]"))
    .filter((element) => element.tagName !== "FORM")
    .map((element) => element.getAttribute("name"));
  expect([...body.keys()].sort()).toEqual(registered.sort());
});
