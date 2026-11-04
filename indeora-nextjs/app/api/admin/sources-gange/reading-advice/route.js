import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getReadingAdvice();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateReadingAdvice(request);
}

