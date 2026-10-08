import Content from '../../content/pages/faq.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('faq');
export default function Page(){return <SitePage pageKey="faq"><Content/></SitePage>;}
