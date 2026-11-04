import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getProgramme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateProgramme(request);
}
