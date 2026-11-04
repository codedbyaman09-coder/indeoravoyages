import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getFilVoyageTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateFilVoyageTheme(request);
}
