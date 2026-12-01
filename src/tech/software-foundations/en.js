// Software foundations: the collection, its ideas and the words inside its drawings.
export default {
  collections: {
    "software-foundations": {
      title: "Software foundations",
      lede: "Patterns every developer meets sooner or later, explained from the start.",
      links: {
        stripe: "How Stripe limits its API: the token bucket and the other limiters it runs",
        mdn429: "The 429 status code and the Retry-After header, in MDN’s web reference",
        backoff: "Why retries need backoff and a random extra (jitter), with charts",
      },
    },
  },

  ideas: {
    "rate-limiting": { title: "Rate limits: when an API says “slow down”", gist: "Why APIs cap how often you can call them, how they count, and how to retry without making things worse.", panels: [
      ["One app floods the API", "Picture an online shop: its website, app and partners call the same API with questions like “Where’s order 418?”. Then a buggy app asks it a thousand times a minute: the server slows, and everyone else’s requests fail. So APIs cap how many requests each client may send, say 60 a minute, and turn the rest away. That cap is a rate limit."],
      ["Counting with a bucket", "A common way to count: each client gets a bucket of 10 tokens, refilled at one a second. Each request takes a token, and an empty bucket turns requests away. So a client can send 10 at once, but only one a second over time. This is a token bucket."],
      ["429: come back later", "A turned-away request gets a clear answer: status code 429, Too Many Requests, often with a Retry-After header saying how many seconds to wait. Many APIs also say how many requests you have left, in headers like X-RateLimit-Remaining, so a client can slow down before it hits the limit."],
      ["Retry, but wait longer each time", "Retrying at once only adds to the jam. A good client waits as long as Retry-After says; without it, it waits longer after each failure: 1 second, then 2, then 4. This is exponential backoff. A small random extra on each wait means clients turned away at the same moment don’t all return at the same moment."],
      ["Limits on both sides", "The services your app uses, such as payments, maps or email, limit you, more generously on a paid plan. Your own API should limit its users too, by API key, account or IP address, so one buggy app can’t slow the shop down for everyone."],
    ]},
  },

  /* words inside the drawings (draw.js) */
  art: {
    rl: {
      buggy: "buggy app", flood: "1,000 a minute", api: "shop API", slow: "slow…", fail: "failed", floodCap: "one app’s flood slows the shop down for everyone",
      refill: "+1 token every second", cap: "holds 10", req: "request", pass: "goes through", empty: "empty:\nturned away", bucketCap: "a burst of 10 is fine, then one a second",
      wait: "come back in 30 seconds",
      now: "retry at once", still: "still 429", grow: "wait longer each time", ok: "200 OK",
      users: "users", shop: "shop API", outside: "payments\nAPI", youLimit: "you limit\nyour users", theyLimit: "they limit\nyou", bothCap: "every link in the chain has its own limit",
    },
  },
};
