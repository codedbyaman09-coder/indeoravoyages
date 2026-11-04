import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getLogisticsTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateLogisticsTheme(request);
}
