import Sidebar from "@/components/Sidebar";
import Workspace from "@/components/Workspace";
import OngoingProjects from "@/components/OngoingProjects";
import Activities from "@/components/Activities";
import QuickStart from "@/components/Quickstart";
import Indexgraph from "@/components/Indexgraph";
import TeamList from "@/components/TeamList";
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex h-screen bg-[#f0f2f5]">

      <Link href="/projects/react">React</Link>

      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <main className="flex-1 p-6">
          <div className="mb-4">
            <Workspace />
          </div>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            <div className="space-y-4 xl:col-span-2">
              <OngoingProjects />
              <Activities />
            </div>
            <div className="space-y-4">
              <QuickStart />
              <Indexgraph />
              <TeamList />
            </div>
          </div>
        </main>
        </div>
    </div>
  );
}
