import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Contact } from "@/components/site/contact";

const fetchMock = vi.fn();

function fillAndSend() {
  render(<Contact />);
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "  Ada  " } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
  fireEvent.change(screen.getByLabelText("Message"), {
    target: { value: "I would like to join." },
  });
  fireEvent.click(screen.getByRole("button", { name: /send message/i }));
}

describe("Contact form", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_WEB3FORMS_ACCESS_KEY", "test-key");
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockReset();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("sends the visitor's name, email, and message, then confirms", async () => {
    fetchMock.mockResolvedValue(Response.json({ success: true }));
    fillAndSend();

    const status = await screen.findByRole("status");
    expect(status.textContent).toContain("Thank you");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchMock.mock.calls[0]![1].body)).toMatchObject({
      access_key: "test-key",
      name: "Ada",
      email: "ada@example.com",
      message: "I would like to join.",
      botcheck: false,
    });
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("keeps the message and shows an error when sending fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockResolvedValue(Response.json({ success: false }, { status: 400 }));
    fillAndSend();

    const status = await screen.findByRole("status");
    expect(status.textContent).toContain("Something went wrong");
    expect(screen.getByLabelText("Message")).toHaveValue("I would like to join.");
  });

  it("never claims a message was sent when no key is set", async () => {
    vi.stubEnv("VITE_WEB3FORMS_ACCESS_KEY", "");
    vi.spyOn(console, "error").mockImplementation(() => {}); // jsdom can't open mailto: links
    fillAndSend();

    await waitFor(() =>
      expect(screen.getByRole("status").textContent).toContain("Your email app should open"),
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
