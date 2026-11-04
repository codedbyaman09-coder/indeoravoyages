import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getChaptersTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateChaptersTheme(request);
}
