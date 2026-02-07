import BackgroundHearts from "@/components/BackgroundHearts";
import ProposalCard from "@/components/ProposalCard";

export default function Home() {
  return (
    <div className="relative flex min-h-screen min-h-[100dvh] min-h-[100svh] flex-col items-center justify-center overflow-x-hidden overflow-y-auto bg-gradient-to-br from-rose-50 via-pink-50/95 to-fuchsia-50 px-4 py-6 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] sm:px-6 sm:py-8 md:px-8">
      <BackgroundHearts />
      <ProposalCard />
    </div>
  );
}
