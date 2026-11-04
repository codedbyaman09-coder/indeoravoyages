import Content from '../../content/pages/desert-festival.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import DesertFestivalModel from '../../backend/models/DesertFestival.js';

export const metadata = pageMetadata('desert-festival');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await DesertFestivalModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching desert-festival settings in Page:', err);
  }

  return (
    <SitePage pageKey="desert-festival">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
