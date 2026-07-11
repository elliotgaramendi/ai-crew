import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { StackFilter } from "@/components/sections/stack/stack-filter";
import type { Technology } from "@/lib/content";

const technologies = [
  {
    name: "React",
    category: "Frontend",
    description: "Component model",
    icon: "SiReact",
  },
  {
    name: "OpenAI",
    category: "AI",
    description: "Frontier models",
    icon: "SiOpenai",
  },
  {
    name: "PostgreSQL",
    category: "Data",
    description: "Relational database",
    icon: "SiPostgresql",
  },
] satisfies Technology[];

describe("StackFilter", () => {
  it("renders all technologies by default", () => {
    render(
      <StackFilter
        categories={["Frontend", "AI", "Data"]}
        items={technologies}
      />,
    );

    expect(screen.getByRole("heading", { name: "React" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "OpenAI" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "PostgreSQL" }),
    ).toBeInTheDocument();
  });

  it("filters technologies by category", async () => {
    const user = userEvent.setup();

    render(
      <StackFilter
        categories={["Frontend", "AI", "Data"]}
        items={technologies}
      />,
    );

    await user.click(screen.getByRole("button", { name: "AI" }));

    expect(screen.getByRole("heading", { name: "OpenAI" })).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "React" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "PostgreSQL" }),
    ).not.toBeInTheDocument();
  });
});
