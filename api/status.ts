import { getServerStatus } from "../src/server/voliEngine.js";

export default function handler(_req: any, res: any) {
  res.status(200).json(getServerStatus());
}
