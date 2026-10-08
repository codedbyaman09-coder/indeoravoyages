import Content from '../../content/pages/conseils-pratiques.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('conseils-pratiques');
export default function Page(){return <SitePage pageKey="conseils-pratiques"><Content/></SitePage>;}
