import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import HomePage from "../app/page";
import AttentionPage from "../app/workspaces/[workspaceId]/attention/page";
import LaunchPage from "../app/workspaces/[workspaceId]/launch/page";
import CampaignsPage from "../app/workspaces/[workspaceId]/launch/campaigns/page";
import MissionsPage from "../app/workspaces/[workspaceId]/launch/missions/page";
import WhiteLabelPage from "../app/workspaces/[workspaceId]/launch/white-label/page";
import OfferPage from "../app/workspaces/[workspaceId]/offer/page";
import TruthPage from "../app/workspaces/[workspaceId]/truth/page";
import NewWorkspacePage from "../app/workspaces/new/page";

async function renderAsyncPage(page: Promise<JSX.Element> | JSX.Element) {
  const resolved = await page;
  return render(resolved);
}

describe("route smoke tests", () => {
  test("home page renders the milestone CTAs", async () => {
    await renderAsyncPage(<HomePage />);

    expect(screen.getByText("Create workspace")).toBeInTheDocument();
    expect(screen.getByText("Open demo workspace")).toBeInTheDocument();
  });

  test("workspace creation route renders the expected onboarding copy", async () => {
    await renderAsyncPage(<NewWorkspacePage />);

    expect(screen.getByText("Name your workspace")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Cook Demo Workspace")).toBeInTheDocument();
  });

  test("truth route renders the source-backed research shell", async () => {
    await renderAsyncPage(TruthPage());

    expect(screen.getByText("What can I research for you today?")).toBeInTheDocument();
    expect(screen.getByText("Research run")).toBeInTheDocument();
  });

  test("offer route renders the structured offer flow", async () => {
    await renderAsyncPage(OfferPage());

    expect(screen.getByText("Pain, solution, pricing, validation")).toBeInTheDocument();
    expect(screen.getByText("Offer generation")).toBeInTheDocument();
  });

  test("attention route renders the landing-page parity surface", async () => {
    await renderAsyncPage(AttentionPage());

    expect(
      screen.getByText("EXCLUSIVE FOR SOLO & SMALL GROUP DENTAL PRACTICES")
    ).toBeInTheDocument();
  });

  test("launch hub renders the guarded launch surfaces", async () => {
    await renderAsyncPage(LaunchPage());

    expect(screen.getByText("Guarded launch surfaces for Milestone 1")).toBeInTheDocument();
    expect(screen.getByText("White Label")).toBeInTheDocument();
    expect(screen.getByText("Campaigns")).toBeInTheDocument();
    expect(screen.getByText("Missions")).toBeInTheDocument();
  });

  test("white-label route renders the expected settings tiles", async () => {
    await renderAsyncPage(WhiteLabelPage());

    expect(screen.getByText("Onboard your clients under your brand")).toBeInTheDocument();
    expect(screen.getByText("Theme & Branding")).toBeInTheDocument();
    expect(screen.getByText("Custom Domain")).toBeInTheDocument();
  });

  test("campaign route renders analytics and campaign rows", async () => {
    await renderAsyncPage(CampaignsPage());

    expect(screen.getByText("Campaign analytics")).toBeInTheDocument();
    expect(screen.getByText("Manage Campaigns")).toBeInTheDocument();
    expect(screen.getByText("TOF | Truth Engine Launch Event")).toBeInTheDocument();
  });

  test("missions route renders the recurring mission intake flow", async () => {
    await renderAsyncPage(MissionsPage());

    expect(screen.getByText("Let's Automate Your Work")).toBeInTheDocument();
    expect(screen.getByDisplayValue("HubSpot")).toBeInTheDocument();
  });
});
