import { SourcesGangeAdminController } from '../../../../../backend/controllers/sourcesGangeController.js';

export async function GET() {
  return await SourcesGangeAdminController.getPostageTheme();
}

export async function POST(request) {
  return await SourcesGangeAdminController.updatePostageTheme(request);
}
