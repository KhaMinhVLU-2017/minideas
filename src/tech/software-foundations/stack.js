export default {
  id: "software-foundations",
  date: "2026-12-01",
  by: { name: "Duy Chung", url: "https://www.linkedin.com/in/chung-khanh-duy-61914317/" },
  related: "building-with-claude",
  resources: [
    { key: "stripe", name: "Stripe", url: "https://stripe.com/blog/rate-limiters" },
    { key: "mdn429", name: "MDN", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429" },
    { key: "backoff", name: "AWS Architecture Blog", url: "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/" },
  ],
  ideas: [
    { slug: "rate-limiting", panels: [["rlFlood"], ["rlBucket"], ["rlReply"], ["rlBackoff"], ["rlBoth"]] },
  ],
};
