import Content, { metadata as contentMetadata } from "../../content/pages/(destinations)/destination-punjab/page";
import SitePage from '../../components/SitePage.jsx';

export const metadata = contentMetadata;

export default function Page() {
    return (
        <SitePage pageKey="destination-punjab">
            <Content />
        </SitePage>
    );
}
