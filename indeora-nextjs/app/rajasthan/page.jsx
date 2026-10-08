import Content from '../../content/pages/rajasthan.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('rajasthan');
export default function Page(){return <SitePage pageKey="rajasthan"><Content/></SitePage>;}
