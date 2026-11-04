import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getChapters();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateChapters(request);
}
