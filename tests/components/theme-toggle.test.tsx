import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useTheme } from "next-themes";
import { describe, expect, it, vi } from "vitest";

import { ThemeToggle } from "@/components/features/theme";

vi.mock("next-themes", () => ({
  useTheme: vi.fn(),
}));

const mockedUseTheme = vi.mocked(useTheme);

describe("ThemeToggle", () => {
  it("switches from dark to light theme", async () => {
    const user = userEvent.setup();
    const setTheme = vi.fn();

    mockedUseTheme.mockReturnValue({
      resolvedTheme: "dark",
      setTheme,
      themes: ["light", "dark", "system"],
    });

    render(<ThemeToggle />);

    await user.click(
      await screen.findByRole("button", { name: "Switch to light theme" }),
    );

    expect(setTheme).toHaveBeenCalledWith("light");
  });

  it("switches from light to dark theme", async () => {
    const user = userEvent.setup();
    const setTheme = vi.fn();

    mockedUseTheme.mockReturnValue({
      resolvedTheme: "light",
      setTheme,
      themes: ["light", "dark", "system"],
    });

    render(<ThemeToggle />);

    await user.click(
      await screen.findByRole("button", { name: "Switch to dark theme" }),
    );

    expect(setTheme).toHaveBeenCalledWith("dark");
  });
});
