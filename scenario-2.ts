// Scenario 2 — Find Maze Play by browser and OS with limits and descending order

import { connectToDatabase } from "./db";

const db = await connectToDatabase();

const cursor = db.collection("maze_play_events").aggregate([
  // {
  //   $match: {
  //     "m.device.client.type": "<BROWSER>",
  //     "m.device.os.name": "<OS>"
  //   }
  // }
  {
    $match: {
      "m.device.client.type": {
        $exists: true,
      },
      "m.device.os.name": {
        $exists: true,
      },
    },
  },
  {
    $sort: {
      "m.device.client.type": -1,
      "m.device.os.name": -1,
    },
  },
  // {
  //   $limit: "<LIMIT>"
  // }
]);
const results = await cursor.toArray();
// console.log(JSON.stringify(results, null, 2));

process.exit(0);
