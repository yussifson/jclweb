import ConstructionLayout from '@/components/ConstructionLayout';
import Simulator from '@/components/Simulator';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Cost Estimator | Pre-Construction Simulator | JCL Royal Group',
  description:
    'Get an indicative cost range for your Ghana building project based on 2026 Greater Accra benchmarks. Not a formal quote — the JCL team confirms exact cost in a Bill of Quantities after a site assessment.',
  path: '/simulator',
});

export default function SimulatorPage() {
  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">Pre-construction simulator</p>
          <h1>An <em>indicative</em> cost range<br />for your build.</h1>
          <p>Shape your project in a few clicks and see an estimated cost range built on 2026 Greater Accra benchmarks. This is a starting point for a conversation, not a quote.</p>
        </header>
        <Simulator />
      </div>
    </ConstructionLayout>
  );
}
