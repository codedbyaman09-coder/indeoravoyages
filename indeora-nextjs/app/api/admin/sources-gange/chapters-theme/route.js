import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateChaptersTheme(request);
}
