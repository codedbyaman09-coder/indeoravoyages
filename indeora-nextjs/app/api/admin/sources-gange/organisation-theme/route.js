import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateOrganisationTheme(request);
}
