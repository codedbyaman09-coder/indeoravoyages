import Content from '../../content/pages/baisakhi.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import BaisakhiModel from '../../backend/models/Baisakhi.js';

export const metadata = pageMetadata('baisakhi');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await BaisakhiModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching baisakhi settings in Page:', err);
  }

  return (
    <SitePage pageKey="baisakhi">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
