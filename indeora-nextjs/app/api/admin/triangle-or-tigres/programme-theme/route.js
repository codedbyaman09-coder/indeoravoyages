import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getProgrammeTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateProgrammeTheme(request);
}
