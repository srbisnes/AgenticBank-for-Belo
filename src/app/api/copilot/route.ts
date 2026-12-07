import { POST as agentsPost, GET as agentsGet } from "@/app/api/agents/route";
export const runtime = "nodejs";
export const POST = agentsPost;
export const GET = agentsGet;
