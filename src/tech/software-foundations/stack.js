export default {
  id: "software-foundations",
  date: "2026-12-02",
  by: { name: "Duy Chung", url: "https://www.linkedin.com/in/chung-khanh-duy-61914317/" },
  related: "building-with-claude",
  resources: [
    { name: "Scaling your API with rate limiters", url: "https://stripe.com/blog/rate-limiters",
      about: "How Stripe limits its API: the token bucket and the other limiters it runs" },
    { name: "429 Too Many Requests – MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429",
      about: "The 429 status code and the Retry-After header, in MDN’s web reference" },
    { name: "Exponential Backoff and Jitter", url: "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/",
      about: "Why retries need backoff and a random extra (jitter), with charts" },
  ],
  ideas: [
    { slug: "rate-limiting", panels: [["rlFlood"], ["rlBucket"], ["rlReply"], ["rlBackoff"], ["rlBoth"]] },
  ],
};
