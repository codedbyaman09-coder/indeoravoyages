import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateProgrammeTheme(request);
}
