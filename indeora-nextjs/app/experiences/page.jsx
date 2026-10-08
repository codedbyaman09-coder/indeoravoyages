import Content from '../../content/pages/experiences.jsx';
import SitePage from '../../components/SitePage.jsx';
import {pageMetadata} from '../../content/metadata.js';
export const metadata=pageMetadata('experiences');
export default function Page(){return <SitePage pageKey="experiences"><Content/></SitePage>;}
