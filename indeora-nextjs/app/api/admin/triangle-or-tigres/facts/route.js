import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getFacts();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateFacts(request);
}
