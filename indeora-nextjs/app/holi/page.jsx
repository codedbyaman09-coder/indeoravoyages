import Content from '../../content/pages/holi.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import HoliModel from '../../backend/models/Holi.js';

export const metadata = pageMetadata('holi');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await HoliModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching holi settings in Page:', err);
  }

  return (
    <SitePage pageKey="holi">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
