import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getHighlightsTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateHighlightsTheme(request);
}
