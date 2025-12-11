// Scenario 5 — Find Filled Form Data for a Specific Maze
// You are given:
// - A mazeId
// - A date range (start date & end date)
// - A maze play status (e.g., completed, failed, inprogress)
// Write a MongoDB aggregation query that:
//  - Filters form submissions belonging to the given maze
//  - Only includes records where:
//      -> The maze play is within the given date range
//      -> Maze play status (sts) matches the specified status
//  - Returns only the form submission details

import { connectToDatabase } from "./db";

const db = await connectToDatabase();

const cursor = db.collection("maze_play_events").aggregate([
  {
    $match: {
      // mi:"<MAZEID>",
      // sts:"<STS>"
    },
  },
  {
    $group: {
      _id: "$mi",
    },
  },
  {
    $lookup: {
      from: "form_data",
      let: { mazeId: "$_id" },
      pipeline: [
        {
          $match: {
            $expr: { $eq: ["$mi", "$$mazeId"] },
          },
        },
        // {
        //   $match: {
        //     created: {
        //       $gte: ISODate("<STARTDATE>"),
        //       $lte: ISODate("<ENDDATE>")
        //     }
        //   }
        // }
      ],
      as: "result",
    },
  },
  {
    $match: {
      result: {
        $ne: [],
        // $elemMatch: {
        //   created: {
        //     $gte: ISODate("<STARTDATE>"),
        //     $lte: ISODate("<ENDDATE>")
        //   }
        // }
      },
    },
  },
  {
    $project: {
      _id: 1,
      form_details: "$result",
    },
  },
]);
const results = await cursor.toArray();
// console.log(JSON.stringify(results, null, 2));

process.exit(0);