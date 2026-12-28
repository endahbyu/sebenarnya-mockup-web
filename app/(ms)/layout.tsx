import RootShell, { siteMetadata } from "@/components/pages/RootShell";

export { viewport } from "@/components/pages/RootShell";
export const metadata = siteMetadata("ms");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ms">{children}</RootShell>;
}
