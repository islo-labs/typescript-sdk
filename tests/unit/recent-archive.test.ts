import { describe, expect, it, vi } from "vitest";
import { AgentsClient } from "../../src/api/resources/agents/client/Client.js";
import { FactoriesClient } from "../../src/api/resources/factories/client/Client.js";

function transport(body: unknown) {
    const fetch = vi.fn(
        async () =>
            new Response(JSON.stringify(body), {
                status: 200,
                headers: { "Content-Type": "application/json" },
            }),
    );
    const options = {
        auth: false as const,
        environment: { control: "https://example.test", compute: "https://compute.example.test" },
        fetch,
    };
    return { fetch, options };
}

describe("Recent archive API", () => {
    it.each([true, false])("sends only the archive flag in the run request body (%s)", async (archived) => {
        const { fetch, options } = transport({ archived_at: archived ? "2026-12-24T00:00:00Z" : null });
        const result = await new FactoriesClient(options).archiveScopedLineRun({
            factory_id: "factory key",
            run_id: "run-id",
            archived,
        });
        expect(fetch).toHaveBeenCalledWith(
            "https://example.test/factories/factory%20key/line-runs/run-id/archive",
            expect.objectContaining({ method: "PATCH", body: JSON.stringify({ archived }) }),
        );
        expect(result.archived_at).toBe(archived ? "2026-12-24T00:00:00Z" : null);
    });

    it.each([true, false])("encodes the archive filter with pagination (%s)", async (archived) => {
        const { fetch, options } = transport({ items: [], next_cursor: null });
        await new FactoriesClient(options).listRecent({
            factory: "-",
            archived,
            kind: "run",
            cursor: "cursor",
            limit: 5,
        });
        expect(fetch).toHaveBeenCalledWith(
            `https://example.test/factories/-/recent?limit=5&cursor=cursor&kind=run&archived=${archived}`,
            expect.objectContaining({ method: "GET" }),
        );
    });

    it("sends the chat archive flag and preserves archived_at in history", async () => {
        const archivedAt = "2026-12-24T00:00:00Z";
        const { fetch, options } = transport({ archived_at: archivedAt });
        const result = await new AgentsClient(options).updateTenantAgentChat({
            factory: "acme",
            region: "test",
            sandbox_name: "sandbox",
            session_name: "session",
            archived: true,
        });
        expect(fetch).toHaveBeenCalledWith(
            "https://example.test/factories/acme/agent-chats/test/sandbox/session",
            expect.objectContaining({ method: "PATCH", body: JSON.stringify({ archived: true }) }),
        );
        expect(result.archived_at).toBe(archivedAt);
    });
});
