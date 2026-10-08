import Content from '../../content/pages/voyages.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('voyages');
export default function Page(){return <SitePage pageKey="voyages"><Content/></SitePage>;}
