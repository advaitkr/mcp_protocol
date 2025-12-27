import {z} from "zod";
import {getUserById} from "../services/user.service.js"

export const getUserTool = {
    description: "Get user details by ID",
    inputSchema:z.object({
        userId:z.string()
    }),
    async run({userId}){
        const user = await getUserById(userId)
        if(!user){
              return {error:"User not found"}
        }
      return user;
    }
}