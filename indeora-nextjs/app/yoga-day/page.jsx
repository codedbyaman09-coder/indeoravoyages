import Content from '../../content/pages/yoga-day.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import YogaDayModel from '../../backend/models/YogaDay.js';

export const metadata = pageMetadata('yoga-day');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await YogaDayModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching yoga-day settings in Page:', err);
  }

  return (
    <SitePage pageKey="yoga-day">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
