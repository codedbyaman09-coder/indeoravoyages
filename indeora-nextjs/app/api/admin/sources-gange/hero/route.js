import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getHero();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updateHero(request);
}
