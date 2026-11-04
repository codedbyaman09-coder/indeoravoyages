import { redirect } from 'next/navigation';

export default async function AdminVoyageSlugPage({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  if (slug) {
    redirect(`/admin/${slug}`);
  }

  redirect('/admin/voyages');
}
