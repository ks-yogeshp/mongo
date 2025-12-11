// no. of player who don't compltete, return result country wise and weekly

import { connectToDatabase } from "./db";

const db = await connectToDatabase();

const cursor = db.collection("maze_play_events").aggregate(
  [
    { $match: { sts: { $ne: "finish" } } },
    {
      $group: {
        _id: {
          year: { $year: "$created" },
          week: { $week: "$created" },
          country: "$m.country",
        },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        year: "$_id.year",
        week: "$_id.week",
        country: "$_id.country",
        count: 1,
      },
    },
    { $sort: { year: -1, week: -1 } },
  ]
);
const results = await cursor.toArray();
// console.log(JSON.stringify(results, null, 2));

process.exit(0);