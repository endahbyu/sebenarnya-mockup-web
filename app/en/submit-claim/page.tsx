import SubmitClaimPage, { claimMetadata } from "@/components/pages/SubmitClaimPage";

export const metadata = claimMetadata("en");

export default function Page() {
  return <SubmitClaimPage lang="en" />;
}
