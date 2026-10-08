import Content from '../../content/pages/diwali.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('diwali');
export default function Page(){return <SitePage pageKey="diwali"><Content/></SitePage>;}
