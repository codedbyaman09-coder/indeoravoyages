import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getFilVoyage();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateFilVoyage(request);
}
