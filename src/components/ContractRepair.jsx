import { readmeSection } from '../constants.js';
import { CONTRACT_REPAIR_CODE } from '../data/content.js';
import { ExternalLink } from '../router.jsx';
import { CodeCard } from './CodeCard.jsx';
import { InstallBox } from './InstallBox.jsx';
import { Reveal } from './Reveal.jsx';

/** The original library, still in the package. Deliberately small. */
export function ContractRepair() {
  return (
    <section id="contract-repair" className="sg-section">
      <div className="sg-container sg-container--narrow sg-repair">
        <Reveal className="sg-repair__copy">
          <div className="sg-eyebrow">Also in the package</div>
          <h2 className="sg-h2">Contract repair.</h2>
          <p className="sg-lede">
            StateGuard began as a contract-repair library, and that part is still here. It
            repairs renamed fields, numbers sent as strings and missing defaults in AI tool
            outputs against a schema, wherever it can infer the fix safely, and fails with a
            structured error when it cannot.
          </p>
          <InstallBox id="repair" className="sg-repair__install" />
          <ExternalLink href={readmeSection('contract-repair')} className="sg-adapter__link">
            Contract repair in the README <span aria-hidden="true">↗</span>
          </ExternalLink>
        </Reveal>
        <Reveal delay={90} className="sg-repair__code">
          <CodeCard
            id="repair-code"
            label="python"
            copyLabel="Copy the contract repair example"
            lang="python"
            code={CONTRACT_REPAIR_CODE}
          />
        </Reveal>
      </div>
    </section>
  );
}
