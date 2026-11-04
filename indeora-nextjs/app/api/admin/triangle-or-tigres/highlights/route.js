import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getHighlights();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateHighlights(request);
}
