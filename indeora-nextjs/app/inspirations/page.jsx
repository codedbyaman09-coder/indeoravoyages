import Content from '../../content/pages/inspirations.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('inspirations');
export default function Page(){return <SitePage pageKey="inspirations"><Content/></SitePage>;}
