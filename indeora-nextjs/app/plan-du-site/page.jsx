import Content from '../../content/pages/plan-du-site.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('plan-du-site');
export default function Page(){return <SitePage pageKey="plan-du-site"><Content/></SitePage>;}
