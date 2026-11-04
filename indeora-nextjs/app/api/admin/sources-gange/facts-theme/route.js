import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getFactsTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateFactsTheme(request);
}
