import { Client as workflowClient } from "@upstash/workflow";
import 'dotenv/config'

export const client = new workflowClient({
    BaseUrl: process.env.QSTASH_URL,
    token: process.env.QSTASH_TOKEN,
})

// await client.trigger({
//   BaseUrl: process.env.QSTASH_URL,
//   token: process.env.QSTASH_TOKEN,
// //   headers: {
// //     "Content-Type": "application/json",
// //   },
// })