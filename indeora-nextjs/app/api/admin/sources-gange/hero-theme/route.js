import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getHeroTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateHeroTheme(request);
}
