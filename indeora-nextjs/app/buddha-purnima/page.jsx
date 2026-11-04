import Content from '../../content/pages/buddha-purnima.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import BuddhaPurnimaModel from '../../backend/models/BuddhaPurnima.js';

export const metadata = pageMetadata('buddha-purnima');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await BuddhaPurnimaModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching buddha-purnima settings in Page:', err);
  }

  return (
    <SitePage pageKey="buddha-purnima">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
