// Scenario 1 —  Write an aggregation query that returns the total count of each event type inside the "e" array for each document.
// For each maze play document:
// Return mi (Maze ID)
// Count how many events exist per event type (example: start, enter, leave, form, scene…)
// Only include documents where:
// "sts" = "inprogress"
// Example output:
// {
//   "mazeId": "b4d9f1fb-c410-41e9-8e1e-9b11d090184a",
//   "eventCounts": [
//     { "type": "start", "count": 1 },
//     { "type": "enter", "count": 3 },
//     { "type": "leave", "count": 3 },
//     { "type": "scene", "count": 1 },
//     { "type": "form", "count": 1 }
//   ]
// }

import { connectToDatabase } from "./db";

const db = await connectToDatabase();

const cursor = await db.collection("maze_play_events").aggregate([
  { $match: { sts: "inprogress" } },
  { $unwind: "$e" },
  {
    $group: {
      _id: {
        mazeId: "$mi",
        eventType: "$e.et",
      },
      count: { $sum: 1 },
    },
  },
  {
    $group: {
      _id: "$_id.mazeId",
      eventCount: {
        $push: {
          type: "$_id.eventType",
          count: "$count",
        },
      },
    },
  },
  {
    $project: {
      _id: 0,
      mazeId: "$_id",
      eventCount: 1,
    },
  },
]);
const results = await cursor.toArray();
// console.log(JSON.stringify(results, null, 2));

process.exit(0);