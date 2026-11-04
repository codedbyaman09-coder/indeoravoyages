import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getFactsTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateFactsTheme(request);
}
