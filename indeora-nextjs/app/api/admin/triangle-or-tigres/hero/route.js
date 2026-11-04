import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getHero();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateHero(request);
}
