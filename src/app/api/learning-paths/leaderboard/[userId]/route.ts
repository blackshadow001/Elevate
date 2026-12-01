import { currentUser } from "@/server/auth";
import { safe } from "@/server/api";
import { guidedLeaderboardProfile } from "@/server/guidedLeaderboard";

export async function GET(
  _request: Request,
  context: { params: Promise<{ userId: string }> }
) {
  const { userId } = await context.params;
  return safe(async () => guidedLeaderboardProfile(userId, await currentUser()));
}
