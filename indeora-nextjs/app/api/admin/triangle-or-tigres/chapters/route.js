import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getChapters();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateChapters(request);
}
