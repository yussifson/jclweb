import ConstructionLayout from '@/components/ConstructionLayout';
import Simulator from '@/components/Simulator';
import { pageMetadata } from '@/lib/seo/site';

export const metadata = pageMetadata({
  title: 'Building Cost Estimator for Greater Accra, Ghana | JCL Royal Group',
  description:
    'Estimate a construction budget with local 2026 cost data from Greater Accra, Ghana. See a planning range by floor area and finish level. Actual costs may vary.',
  path: '/simulator',
});

export default function SimulatorPage() {
  return (
    <ConstructionLayout>
      <div className="content-width">
        <header className="page-heading">
          <p className="eyebrow">Pre-construction simulator</p>
          <h1>An <em>indicative</em> cost range<br />for your build.</h1>
          <p>Enter your floor area and choose a finish level. We use local construction cost data from Greater Accra, Ghana, to estimate a budget range for early planning.</p>
        </header>
        <Simulator />
      </div>
    </ConstructionLayout>
  );
}
