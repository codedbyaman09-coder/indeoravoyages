import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getCta();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateCta(request);
}
