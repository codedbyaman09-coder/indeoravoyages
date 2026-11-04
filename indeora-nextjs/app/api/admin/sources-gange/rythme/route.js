import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getRythme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateRythme(request);
}
