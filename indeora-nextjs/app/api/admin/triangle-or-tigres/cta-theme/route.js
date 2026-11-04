import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getCtaTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateCtaTheme(request);
}
