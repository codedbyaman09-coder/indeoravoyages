import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getReadingAdviceTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateReadingAdviceTheme(request);
}
