import Content from '../../content/pages/diwali.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import DiwaliModel from '../../backend/models/Diwali.js';

export const metadata = pageMetadata('diwali');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await DiwaliModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching diwali settings in Page:', err);
  }

  return (
    <SitePage pageKey="diwali">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
