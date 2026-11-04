import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateWhyIndeora(request);
}
