// Utility functions for CORS proxy and fetching

export async function fetchWithProxy(url: string): Promise<string> {
  const proxies = [
    {
      url: `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
      type: "raw",
    },
    {
      url: `https://cors-anywhere.herokuapp.com/${url}`,
      type: "direct",
    },
    {
      url: `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
      type: "direct",
    },
  ];

  for (const proxy of proxies) {
    try {
      console.log(`Trying proxy: ${proxy.url.substring(0, 60)}...`);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(proxy.url, {
        signal: controller.signal,
        headers: {
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const text = await response.text();

      if (
        text &&
        text.length > 100 &&
        (text.includes("ytInitialPlayerResponse") ||
          text.includes("playerResponse") ||
          text.includes("ytInitialData"))
      ) {
        return text;
      }
    } catch (error) {
      console.log(`Proxy failed:`, error);
      continue;
    }
  }

  throw new Error("All proxies failed to fetch YouTube data");
}

export async function fetchWithRetry(
  url: string,
  maxRetries: number = 2,
  delay: number = 1000,
): Promise<string> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fetchWithProxy(url);
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, delay * (i + 1)));
    }
  }
  throw new Error("Max retries exceeded");
}
