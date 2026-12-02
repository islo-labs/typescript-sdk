import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetcher as defaultFetcher, type Fetcher, type FetchFunction } from "../src/core/index.js";
import { Islo } from "../src/index.js";

describe("compute region discovery", () => {
    beforeEach(() => {
        vi.stubEnv("ISLO_API_KEY", "");
        vi.stubEnv("ISLO_BASE_URL", "");
        vi.stubEnv("ISLO_COMPUTE_URL", "");
    });
    afterEach(() => vi.unstubAllEnvs());

    const regions = {
        items: [
            { api_url: "https://wrong.example", is_default: false },
            { api_url: "https://compute.example/prefix", is_default: true },
        ],
        next_cursor: null,
    };

    it("discovers on the configured control URL with auth and coalesces concurrent requests", async () => {
        const fetchMock = vi.fn<typeof fetch>(async (url, init) => {
            expect(new Headers(init?.headers).get("Authorization")).toBe("Bearer jwt");
            if (String(url) === "https://control.example/api/tenants/regions") {
                return Response.json(regions);
            }
            expect(String(url)).toBe("https://compute.example/prefix/sandboxes");
            return Response.json({ items: [] });
        });
        const client = new Islo({ baseUrl: "https://control.example/api", exchangedToken: "jwt", fetch: fetchMock });
        expect(fetchMock).not.toHaveBeenCalled();
        await Promise.all([client.sandboxes.listSandboxes(), client.sandboxes.listSandboxes()]);
        await client.sandboxes.listSandboxes();
        expect(fetchMock).toHaveBeenCalledTimes(4);
    });

    it("uses only the environment variable override", async () => {
        vi.stubEnv("ISLO_COMPUTE_URL", "https://override.example");
        const fetchMock = vi.fn<typeof fetch>(async (url) => {
            expect(String(url)).toBe("https://override.example/sandboxes");
            return Response.json({ items: [] });
        });
        await new Islo({ fetch: fetchMock }).sandboxes.listSandboxes();
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("exposes no explicit compute URL or environment option", () => {
        // @ts-expect-error Compute destinations are configured only through ISLO_COMPUTE_URL or discovery.
        new Islo({ computeUrl: "https://explicit.example" });
        // @ts-expect-error Environment objects cannot bypass compute discovery.
        new Islo({ environment: { control: "https://control.example", compute: "https://explicit.example" } });
    });

    it.each([
        { items: [] },
        { items: [{ api_url: "", is_default: true }] },
    ])("rejects unusable default regions", async (body) => {
        const fetchMock = vi.fn<typeof fetch>(async (url) => {
            expect(String(url)).toBe("https://control.example/tenants/regions");
            return Response.json(body);
        });
        await expect(
            new Islo({ baseUrl: "https://control.example", fetch: fetchMock }).sandboxes.listSandboxes(),
        ).rejects.toThrow("default region");
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("propagates discovery errors and permits a later retry", async () => {
        const fetchMock = vi
            .fn<typeof fetch>()
            .mockResolvedValueOnce(Response.json({ message: "denied" }, { status: 401 }))
            .mockResolvedValueOnce(Response.json(regions))
            .mockResolvedValueOnce(Response.json({ items: [] }));
        const client = new Islo({ baseUrl: "https://control.example", fetch: fetchMock });
        await expect(client.sandboxes.listSandboxes()).rejects.toMatchObject({ statusCode: 401 });
        expect(fetchMock).toHaveBeenCalledTimes(1);
        await client.sandboxes.listSandboxes();
        expect(fetchMock).toHaveBeenCalledTimes(3);
    });

    it("uses a custom fetcher for both discovery and compute", async () => {
        const urls: string[] = [];
        const fetcher: FetchFunction = async <R>(args: Fetcher.Args) => {
            urls.push(args.url);
            return defaultFetcher<R>({
                ...args,
                fetchFn: async () => Response.json(args.url.endsWith("tenants/regions") ? regions : { items: [] }),
            });
        };
        const client = new Islo({ baseUrl: "https://control.example", fetcher });
        await client.sandboxes.listSandboxes();
        expect(urls).toEqual(["https://control.example/tenants/regions", "https://compute.example/prefix/sandboxes"]);
    });
});
