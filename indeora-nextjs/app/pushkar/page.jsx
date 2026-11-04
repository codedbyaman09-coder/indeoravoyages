import Content from '../../content/pages/pushkar.jsx';
import SitePage from '../../components/SitePage.jsx';
import { pageMetadata } from '../../content/metadata.js';
import PushkarModel from '../../backend/models/Pushkar.js';

export const metadata = pageMetadata('pushkar');
export const dynamic = 'force-dynamic';

export default async function Page() {
  let settings = {};
  try {
    settings = await PushkarModel.getAllPageSettings();
  } catch (err) {
    console.error('Error fetching pushkar settings in Page:', err);
  }

  return (
    <SitePage pageKey="pushkar">
      <Content pageSettings={settings} />
    </SitePage>
  );
}
