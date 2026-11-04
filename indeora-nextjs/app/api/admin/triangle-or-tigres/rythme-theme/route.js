import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getRythmeTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateRythmeTheme(request);
}
