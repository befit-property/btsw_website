import SimTabs from "@/components/simulations/SimTabs/page";


export default function SimulationsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SimTabs />
      {children}
    </>
  );
}