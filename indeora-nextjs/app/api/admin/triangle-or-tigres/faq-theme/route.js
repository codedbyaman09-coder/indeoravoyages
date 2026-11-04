import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getFaqTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateFaqTheme(request);
}
