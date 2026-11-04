import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getRelatedJourneysTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateRelatedJourneysTheme(request);
}
