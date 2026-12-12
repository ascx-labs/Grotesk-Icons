import { getAllIcons } from "@/lib/icons";

const VARIANTS = new Set(["outline", "solid", "tonal", "duotone", "glass", "pixelated", "dotted"]);

export function GET(request: Request) {
  const requested = new URL(request.url).searchParams.get("variant") ?? "outline";
  const variant = VARIANTS.has(requested) ? requested : "outline";
  const icons = getAllIcons(variant);

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const sendNext = (index: number) => {
        try {
          if (request.signal.aborted || index >= icons.length) {
            if (!request.signal.aborted) controller.enqueue(encoder.encode("event: complete\ndata: {}\n\n"));
            controller.close();
            return;
          }

          controller.enqueue(encoder.encode(`event: icon\ndata: ${JSON.stringify(icons[index])}\n\n`));
          setTimeout(() => sendNext(index + 1), 0);
        } catch (error) {
          controller.error(error);
        }
      };

      sendNext(0);
    },
  });

  return new Response(stream, {
    headers: {
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "Content-Type": "text/event-stream; charset=utf-8",
      "X-Accel-Buffering": "no",
    },
  });
}
