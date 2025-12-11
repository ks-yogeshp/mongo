// Scenario 4 — get all the Certificates Issued for a Specific Maze
//  You are provided with a mazeId.
//  Your task is to get all certificates for this maze up until now (current date).
//  Result should return all the certificates with their number and basic data

import { connectToDatabase } from "./db";

const db = await connectToDatabase();

const cursor = db.collection("maze_play_events").aggregate([
  // {
  //   $match: {
  //     mi: "<MAZEID>"
  //   }
  // },
  {
    $lookup: {
      from: "maze_play_certificates",
      let: {
        localId: {
          $toString: "$_id",
        },
      },
      pipeline: [
        {
          $match: {
            $expr: {
              $eq: ["$mazePlayId", "$$localId"],
            },
          },    
        },
        // {
        //   $match: {
        //     created: {
        //       $lt: new Date(<DATE>)
        //     }
        //   }
        // },
      ],
      as: "result",
    },
  },
  {
    $match: {
      result: {
        $ne: [],
      },
    },
  },
  {
    $group: {
      _id: "$mi",
      certificates: {
        $push: "$result",
      },
      count: {
        $sum: 1,
      },
    },
  },
  {
    $project: {
      _id: 1,
      certificates: {
        $reduce: {
          input: "$certificates",
          initialValue: [],
          in: {
            $concatArrays: ["$$value", "$$this"],
          },
        },
      },
      count: 1,
    },
  },
]);
const results = await cursor.toArray();
// console.log(JSON.stringify(results, null, 2));

process.exit(0);