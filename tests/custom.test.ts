/**
 * This is a custom test file, if you wish to add more tests
 * to your SDK.
 * Be sure to mark this file in `.fernignore`.
 *
 * If you include example requests/responses in your fern definition,
 * you will have tests automatically generated for you.
 */
import { Islo, type IsloApi } from "../src/index.js";

describe("test", () => {
    it("default", () => {
        expect(true).toBe(true);
    });

    it("rejects mixed apiKey and exchangedToken auth", () => {
        expect(() => {
            new Islo({
                apiKey: "access-key",
                exchangedToken: "session-jwt",
            });
        }).toThrow("Islo accepts either 'apiKey' or 'exchangedToken', not both.");
    });

    it("uses the supplied exchanged token directly", async () => {
        const client = new Islo({
            exchangedToken: async () => "session-jwt",
            environment: {
                control: "https://control.customer.example.com",
                compute: "https://compute.customer.example.com",
            },
        });

        const auth = await (client as any)._options.authProvider.getAuthRequest();

        expect(auth.headers.Authorization).toBe("Bearer session-jwt");
    });

    it("does not exchange supplied exchanged tokens through /auth/token", async () => {
        const fetchMock = vi.fn<typeof fetch>();
        const client = new Islo({
            exchangedToken: "session-jwt",
            environment: {
                control: "https://control.customer.example.com",
                compute: "https://compute.customer.example.com",
            },
            fetch: fetchMock,
        });

        const auth = await (client as any)._options.authProvider.getAuthRequest();

        expect(auth.headers.Authorization).toBe("Bearer session-jwt");
        expect(fetchMock).not.toHaveBeenCalled();
    });
});

describe("platform event selectors", () => {
    it("represents Job completion and legacy Line selectors", () => {
        const job: IsloApi.EventTriggerSectionInput = {
            event: "islo.job_run.finished",
            selector: { jobs: ["ci"] },
        };
        const restored: IsloApi.EventTriggerSectionOutput = JSON.parse(JSON.stringify(job));
        expect(restored).toEqual({ event: "islo.job_run.finished", selector: { jobs: ["ci"] } });
        expect(restored.lines).toBeUndefined();
        const line: IsloApi.EventTriggerSectionInput = { event: "islo.line_run.finished", lines: ["ci"] };
        expect(line.lines).toEqual(["ci"]);
    });
});

describe("event type catalog", () => {
    it("uses the control API and preserves Factory scope and JSON schemas", async () => {
        const schema = { type: "object", $defs: { value: { type: "string" } } };
        const detail: IsloApi.EventTypeDetails = {
            type: "ci.result",
            source: "https://app.islo.dev",
            subject_rule: "factories/example",
            dataschema: "https://api.islo.dev/event-types/ci.result/schemas/hash?factory_id=my-factory",
            schema_version: "hash",
            data_schema: schema,
            artifact_types: [],
            artifact_schemas: {},
            example: null,
            published: false,
        };
        const urls: URL[] = [];
        const fetchMock = vi.fn<typeof fetch>().mockImplementation(async (input) => {
            const url = new URL(input instanceof Request ? input.url : String(input));
            urls.push(url);
            const body = url.pathname.endsWith("/schemas/hash")
                ? schema
                : url.pathname.endsWith("/ci.result")
                  ? detail
                  : { items: [detail] };
            return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
        });
        const client = new Islo({
            exchangedToken: "offline-token",
            environment: { control: "https://control.example.com", compute: "https://compute.example.com" },
            fetch: fetchMock,
        });
        expect((await client.eventTypes.getEventTypes({ factory_id: "my-factory" })).items[0].published).toBe(false);
        expect(await client.eventTypes.getEventType({ type: "ci.result", factory_id: "my-factory" })).toEqual(detail);
        expect(
            await client.eventTypes.getEventTypeSchema({
                type: "ci.result",
                version: "hash",
                factory_id: "my-factory",
            }),
        ).toEqual(schema);
        expect(urls.map((url) => url.pathname)).toEqual([
            "/event-types",
            "/event-types/ci.result",
            "/event-types/ci.result/schemas/hash",
        ]);
        for (const url of urls) {
            expect(url.origin).toBe("https://control.example.com");
            expect(url.searchParams.get("factory_id")).toBe("my-factory");
        }
    });

    it("preserves a missing type's 404 status", async () => {
        const client = new Islo({
            exchangedToken: "offline-token",
            fetch: async () => new Response('{"code":"RESOURCE_NOT_FOUND"}', { status: 404 }),
        });
        await expect(client.eventTypes.getEventType({ type: "unknown.type" })).rejects.toMatchObject({
            statusCode: 404,
        });
    });
});
