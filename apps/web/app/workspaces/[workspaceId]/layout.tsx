import { AppShell } from "../../../components/app-shell";

export default async function WorkspaceLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ workspaceId: string }>;
}>) {
  const { workspaceId } = await params;

  return <AppShell workspaceId={workspaceId}>{children}</AppShell>;
}
