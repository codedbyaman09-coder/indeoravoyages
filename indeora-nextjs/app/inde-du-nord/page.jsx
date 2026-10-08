import Content from '../../content/pages/inde-du-nord.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('inde-du-nord');
export default function Page(){return <SitePage pageKey="inde-du-nord"><Content/></SitePage>;}
