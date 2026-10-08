import Content from '../../content/pages/karnataka.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('karnataka');
export default function Page(){return <SitePage pageKey="karnataka"><Content/></SitePage>;}
