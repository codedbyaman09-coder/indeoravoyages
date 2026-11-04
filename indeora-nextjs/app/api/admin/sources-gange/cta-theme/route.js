import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getCtaTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateCtaTheme(request);
}
