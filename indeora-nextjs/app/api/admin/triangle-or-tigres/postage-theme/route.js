import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getPostageTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updatePostageTheme(request);
}
