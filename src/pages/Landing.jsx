import { Hero } from '../components/Hero.jsx';
import { Problem } from '../components/Problem.jsx';
import { HowItWorks } from '../components/HowItWorks.jsx';
import { TryIt } from '../components/TryIt.jsx';
import { Limits } from '../components/Limits.jsx';
import { Evidence } from '../components/Evidence.jsx';
import { StartHere } from '../components/StartHere.jsx';
import { ContractRepair } from '../components/ContractRepair.jsx';
import { FieldReport } from '../components/FieldReport.jsx';

export function Landing() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <TryIt />
      <Limits />
      <Evidence />
      <StartHere />
      <ContractRepair />
      <FieldReport />
    </>
  );
}
