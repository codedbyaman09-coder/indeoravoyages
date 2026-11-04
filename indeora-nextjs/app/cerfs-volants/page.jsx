import Content from '../../content/pages/cerfs-volants.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import CerfsVolantsModel from '../../backend/models/CerfsVolants.js';

export const metadata = pageMetadata('cerfs-volants');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await CerfsVolantsModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching cerfs-volants settings in Page:', err);
  }

  return (
    <SitePage pageKey="cerfs-volants">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
