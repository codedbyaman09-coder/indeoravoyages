import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getRelatedJourneys();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateRelatedJourneys(request);
}
