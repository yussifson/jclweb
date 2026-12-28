import { products, staff, db } from '@/lib/tonefo/store';
import {
  client,
  hostedWithoutCatalogue,
  usingCloud,
  cloudStaff,
  cloudProducts,
} from '@/lib/tonefo/cloud';
import Admin from './Admin';
import '../tonefo/catalogue.css';
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Tonefo staff | JCL',
  robots: { index: false, follow: false },
};
export default async function AdminPage() {
  if (hostedWithoutCatalogue()) return <Admin user="" initial={[]} configured={false} />;
  if (usingCloud()) {
    const api = await client();
    const user = await cloudStaff(api);
    return (
      <Admin
        user={user?.email || ''}
        superAdmin={user?.superAdmin ?? false}
        initial={user ? await cloudProducts(api, true) : []}
        configured
        cloud
      />
    );
  }
  const name = await staff();
  return (
    <Admin
      user={name || ''}
      initial={name ? products(true) : []}
      configured={!!db().prepare('SELECT 1 FROM staff LIMIT 1').get()}
    />
  );
}
