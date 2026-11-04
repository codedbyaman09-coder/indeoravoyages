import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getFilVoyageTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateFilVoyageTheme(request);
}
