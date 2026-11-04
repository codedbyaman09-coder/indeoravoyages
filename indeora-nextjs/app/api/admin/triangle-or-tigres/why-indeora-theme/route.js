import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getWhyIndeoraTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateWhyIndeoraTheme(request);
}
