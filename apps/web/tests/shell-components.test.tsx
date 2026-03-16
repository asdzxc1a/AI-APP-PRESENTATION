import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AppShell } from "../components/app-shell";

describe("app shell", () => {
  test("renders workspace memory, stage navigation, and core navigation groups", () => {
    render(
      <AppShell workspaceId="demo-cook">
        <div>Child content</div>
      </AppShell>
    );

    expect(screen.getByText("Cook.ai")).toBeInTheDocument();
    expect(screen.getByText("Cook Demo Workspace")).toBeInTheDocument();
    expect(screen.getByText("Truth")).toBeInTheDocument();
    expect(screen.getByText("Offer")).toBeInTheDocument();
    expect(screen.getByText("Attention")).toBeInTheDocument();
    expect(screen.getByText("Launch / Ops")).toBeInTheDocument();
    expect(screen.getByText("Missions")).toBeInTheDocument();
    expect(screen.getByText("Child content")).toBeInTheDocument();
  });
});
