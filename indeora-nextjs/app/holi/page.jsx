import Content from '../../content/pages/holi.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('holi');
export default function Page(){return <SitePage pageKey="holi"><Content/></SitePage>;}
