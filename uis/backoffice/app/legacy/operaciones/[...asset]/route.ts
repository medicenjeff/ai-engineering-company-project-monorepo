import { legacyAsset } from "../../../../../../packages/shared/frontend/legacy-assets";

export function GET(request: Request, context: { params: Promise<{ asset: string[] }> }) {
  return legacyAsset(request, context, "operaciones");
}
