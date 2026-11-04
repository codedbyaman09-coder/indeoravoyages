import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getPostage();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updatePostage(request);
}
