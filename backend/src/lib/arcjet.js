import arcjet, { shield, detectBot, slidingWindow } from "@arcjet/node";
import { ENV } from "./env.js";

const aj = arcjet({
    key: ENV.ARCJET_KEY,
    rules:[
        shield({mode:"LIVE"}),
        detectBot({
            mode:"DRY_RUN", //DRY_RUN if u wanna see rate limit insrwad of bot access
            allow:[
                "CATEGORY:SEARCH_ENGINE",
            ],
        }),
        slidingWindow({
            mode:"LIVE",
            max:100,
            interval:60,
        }),
   ],
});
 export default aj;