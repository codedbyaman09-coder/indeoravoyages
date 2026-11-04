import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getFaqTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateFaqTheme(request);
}
