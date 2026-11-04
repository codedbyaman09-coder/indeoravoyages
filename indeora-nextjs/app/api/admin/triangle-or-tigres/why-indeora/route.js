import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getWhyIndeora();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateWhyIndeora(request);
}
