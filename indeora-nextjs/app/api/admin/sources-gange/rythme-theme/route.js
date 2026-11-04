import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateRythmeTheme(request);
}
