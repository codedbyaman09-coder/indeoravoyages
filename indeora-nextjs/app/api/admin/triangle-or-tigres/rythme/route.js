import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getRythme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateRythme(request);
}
