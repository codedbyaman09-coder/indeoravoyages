import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getCta();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateCta(request);
}
