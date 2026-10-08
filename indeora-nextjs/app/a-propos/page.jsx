import Content from '../../content/pages/a-propos.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('a-propos');
export default function Page(){return <SitePage pageKey="a-propos"><Content/></SitePage>;}
