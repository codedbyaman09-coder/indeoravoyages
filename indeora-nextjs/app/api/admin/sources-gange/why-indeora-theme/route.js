import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateWhyIndeoraTheme(request);
}
