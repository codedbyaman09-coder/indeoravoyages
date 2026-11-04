import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getFaq();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateFaq(request);
}
