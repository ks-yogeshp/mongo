// return user who spent 30 sec or less and didn't finish

import { connectToDatabase } from "./db";

const db = await connectToDatabase();

const cursor = db.collection("maze_play_events").aggregate(
  [
    {
      $match: {
        $expr: {
          $lt: [
            {
              $dateDiff: {
                startDate: { $first: "$e.t" },
                endDate: { $last: "$e.t" },
                unit: "second",
              },
            },
            30,
          ],
        },
        sts: { $ne: "finish" },
      },
    },
    // optional addFields stage
    {
      $addFields: {
        startTime: { $first: "$e.t" },
        endTime: { $last: "$e.t" },
        timeSpent: {
          $dateDiff: {
            startDate: { $first: "$e.t" },
            endDate: { $last: "$e.t" },
            unit: "second",
          },
        },
      },
    },
  ]
);
const results = await cursor.toArray();
// console.log(JSON.stringify(results, null, 2));

process.exit(0);