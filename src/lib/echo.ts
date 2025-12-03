import { BASE_URL } from "@/services/Urls";
import Echo from "laravel-echo";
import Pusher from "pusher-js";

// debug
// @ts-ignore
Pusher.logToConsole = true;
// @ts-ignore
window.Pusher = Pusher;

const echo =
  typeof window !== "undefined"
    ? new Echo({
        broadcaster: "pusher",
        key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
        cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
        forceTLS: true,
        namespace: "",

        
      })
    : null;

// global connection logging
echo?.connector.pusher.connection.bind("connected", () =>
  console.log("[Pusher] Connected")
);
echo?.connector.pusher.connection.bind("error", (err) =>
  console.error("[Pusher] Error", err)
);
echo?.connector.pusher.connection.bind("disconnected", () =>
  console.log("[Pusher] Disconnected")
);

export default echo;
