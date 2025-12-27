import {z} from "zod"

export const healthTool = {
     description: "Check service health",
     inputSchema:z.object({}),
     async run(){

         return {
            status:"OK",
            timestamp:new Date().toISOString

         }



     }

}