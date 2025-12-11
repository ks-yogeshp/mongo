// Scenario 3 — A  maze id is given, count restart, success, in progress
// and finish plays of the maze filtering by user name

import { connectToDatabase } from "./db";

const db = await connectToDatabase();

const cursor = db.collection("maze_play_events").aggregate(
  [
    // {
    //     $match: {
    //         mi: "<MAZEID>"
    //         "u.user": "<USERNAME>"
    //     }
    // },
    {
      $group: {
        _id: { mi: "$mi", sts: "$sts" },
        count: { $sum: 1 },
      },
    },
    {
      $group: {
        _id: "$_id.mi",
        count: {
          $push: {
            type: "$_id.sts",
            count: "$count",
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        mazeId: "$_id",
        count: 1,
      },
    },
  ]
);
const results = await cursor.toArray();
// console.log(JSON.stringify(results, null, 2));

process.exit(0);