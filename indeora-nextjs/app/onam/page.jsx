import Content from '../../content/pages/onam.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import OnamModel from '../../backend/models/Onam.js';

export const metadata = pageMetadata('onam');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await OnamModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching onam settings in Page:', err);
  }

  return (
    <SitePage pageKey="onam">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
