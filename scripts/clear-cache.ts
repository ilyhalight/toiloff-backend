import { GuestMessageService } from "@/modules/guestbook/service";
import { ProjectService } from "@/modules/projects/service";
import { StatsService } from "@/modules/stats/service";
import { client } from "@/shared/cache";

async function delByPrefix(prefix: string) {
  await client
    .keys(`${prefix}:*`)
    .then((keys) => {
      if (!keys.length) {
        return;
      }
      return client.del(...keys);
    })
    .catch((err) => {
      console.error(`Failed to delete keys by prefix ${prefix}`, err);
    });
}

async function main() {
  await delByPrefix(GuestMessageService.prefix);
  await delByPrefix(ProjectService.prefix);
  await client.del(StatsService.statsKey);
  await client.del(StatsService.llmUsageKey);
  await client.del(StatsService.githubSnapshotKey);
  console.log("Cache cleared successfully");
}

await main();
