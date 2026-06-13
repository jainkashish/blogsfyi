window.blogContents = window.blogContents || {};
window.blogContents[6] = `
<p>Your API Gateway is the "front door" of your system. In a microservices world, it is the single most critical component for security and observability. This guide explores how to build a sub-millisecond gateway at scale.</p>

<h2>Why Envoy?</h2>
<p>Envoy has won the battle of the proxies. Its L7 filter chain is the industry standard for programmable traffic. But with great power comes great configuration complexity.</p>

<h2>Rate Limiting: The Token Bucket Algorithm</h2>
<p>Distributed rate limiting is hard. If you have 100 gateway nodes, how do they coordinate? A centralized Redis can become a bottleneck. We use a <strong>Local + Global</strong> hybrid approach.</p>

<div class="formula">
    B(t) = min( Capacity, B(t-Δt) + Rate * Δt )
</div>

<p>Each node keeps a local bucket for ultra-fast checks, and periodically synchronizes with a global Redis for cluster-wide enforcement. This ensures that a single bad actor can't bring down your entire network even if they hit multiple nodes.</p>

<h2>The Zero-Copy Path</h2>
<p>To achieve sub-millisecond latency, we must avoid copying data between kernel and user space. Modern gateways use <strong>eBPF</strong> and <strong>XDP</strong> to process packets directly in the kernel before they even reach the proxy application.</p>

<pre><code class="language-c"># Simplified eBPF filter for rate limiting
SEC("xdp_prog")
int xdp_limit(struct xdp_md *ctx) {
    if (limit_exceeded(ctx->remote_ip))
        return XDP_DROP;
    return XDP_PASS;
}</code></pre>

<h2>Observability: The Cost of Knowledge</h2>
<p>Logging every request adds 5-10ms of latency. To combat this, we use <strong>Sampling</strong> and <strong>eBPF-based metrics</strong> which aggregate data in-kernel, sending only summary stats to your monitoring stack (Prometheus/Grafana).</p>

<h2>Conclusion</h2>
<p>The modern gateway is no longer a simple proxy; it is a globally distributed, kernel-integrated security and routing mesh. Optimize your filter chains, use eBPF where possible, and never underestimate the latency of a single string copy.</p>
`;
