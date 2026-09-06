import type { ScanEvent } from "./scan-event.ts";

async function post(url: string, body: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Broker answered ${response.status}`);
  return response.json() as Promise<any>;
}

export function createBrokerClient(port: number) {
  const base = `http://127.0.0.1:${port}`;
  let tail: Promise<unknown> = Promise.resolve();
  return {
    /** Publishes one at a time so events leave the gateway in the order they were accepted. */
    publish(event: ScanEvent): Promise<void> {
      const sent = tail.then(() => post(`${base}/publish`, { event }));
      tail = sent.catch(() => {});
      return sent.then(() => {});
    },
    async lease(max: number, visibilityMs: number) {
      const answer = await post(`${base}/lease`, { max, visibilityMs });
      return answer.messages as { id: string; body: ScanEvent }[];
    },
    ack: (id: string) => post(`${base}/ack`, { id }),
    async depth(): Promise<number> {
      const response = await fetch(`${base}/depth`);
      return ((await response.json()) as { depth: number }).depth;
    },
  };
}
