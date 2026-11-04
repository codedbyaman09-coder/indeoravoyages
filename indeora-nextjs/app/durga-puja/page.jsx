import Content from '../../content/pages/durga-puja.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import DurgaPujaModel from '../../backend/models/DurgaPuja.js';

export const metadata = pageMetadata('durga-puja');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await DurgaPujaModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching durga-puja settings in Page:', err);
  }

  return (
    <SitePage pageKey="durga-puja">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
