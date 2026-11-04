import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getHeroTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateHeroTheme(request);
}
