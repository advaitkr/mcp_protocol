import { Server } from "@modelcontextprotocol/sdk/server";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { healthTool } from "./tools/health.tool.js";
import { getUserTool } from "./tools/user.tool.js";

const server = new Server(
  {
    name: "standard-mcp",
    version: "1.0.0",
  },
  {
    tools: {
      health: healthTool,
      getUser: getUserTool,
    },
  }
);

const transport = new StdioServerTransport()
await server.connect(transport);
