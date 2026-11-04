import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getHighlights();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateHighlights(request);
}
