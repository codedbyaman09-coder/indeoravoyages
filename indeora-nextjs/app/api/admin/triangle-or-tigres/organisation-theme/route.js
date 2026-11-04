import { TriangleOrTigresAdminController } from '../../../../../backend/controllers/triangleOrTigresController.js';

export async function GET() {
  return await TriangleOrTigresAdminController.getOrganisationTheme();
}

export async function POST(request) {
  return await TriangleOrTigresAdminController.updateOrganisationTheme(request);
}
