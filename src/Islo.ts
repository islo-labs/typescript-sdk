/**
 * High-level Islo client with automatic API key exchange and token refresh.
 *
 * Mirrors the Python `Islo` class: provide an `apiKey` to exchange it
 * for a session JWT, or provide an existing `exchangedToken` directly.
 */

import type { BaseClientOptions } from "./BaseClient.js";
import { Islo as FernIslo } from "./Client.js";
import { fetcher as defaultFetcher } from "./core/index.js";
import { TokenProvider } from "./custom/tokenProvider.js";
import type { IsloApiEnvironmentUrls } from "./environments.js";

const DEFAULT_BASE_URL = "https://api.islo.dev";
const COMPUTE_DISCOVERY_URL = "https://compute.invalid";
const ENV_API_KEY = "ISLO_API_KEY";
const ENV_BASE_URL = "ISLO_BASE_URL";
const ENV_COMPUTE_URL = "ISLO_COMPUTE_URL";

function readEnv(name: string): string | undefined {
    if (typeof process !== "undefined" && process.env != null) {
        const v = process.env[name];
        return v && v.length > 0 ? v : undefined;
    }
    return undefined;
}

function resolveEnvironment(baseUrl?: string): IsloApiEnvironmentUrls {
    return {
        control: baseUrl ?? readEnv(ENV_BASE_URL) ?? DEFAULT_BASE_URL,
        compute: readEnv(ENV_COMPUTE_URL) ?? COMPUTE_DISCOVERY_URL,
    };
}

function resolveCredential({
    apiKey,
    exchangedToken,
    baseUrl,
    refreshMarginSec,
    fetch,
}: {
    apiKey?: string;
    exchangedToken?: NonNullable<BaseClientOptions["apiKey"]>;
    baseUrl: string;
    refreshMarginSec?: number;
    fetch?: BaseClientOptions["fetch"];
}): BaseClientOptions["apiKey"] {
    if (apiKey != null && exchangedToken != null) {
        throw new Error("Islo accepts either 'apiKey' or 'exchangedToken', not both.");
    }

    if (exchangedToken != null) {
        return exchangedToken;
    }

    const resolvedApiKey = apiKey ?? readEnv(ENV_API_KEY);
    if (resolvedApiKey == null) {
        return undefined;
    }

    const provider = new TokenProvider({
        baseUrl,
        apiKey: resolvedApiKey,
        refreshMarginSec,
        fetch,
    });
    return () => provider.getToken();
}

export declare namespace Islo {
    export interface Options extends Omit<BaseClientOptions, "apiKey" | "baseUrl" | "environment"> {
        /**
         * Islo API key (Descope access key). Exchanged for a short-lived JWT
         * automatically. Falls back to the `ISLO_API_KEY` environment variable.
         */
        apiKey?: string;
        /**
         * Existing exchanged token. Used directly without access-key exchange.
         */
        exchangedToken?: NonNullable<BaseClientOptions["apiKey"]>;
        /**
         * Override the control-plane API base URL. Falls back to `ISLO_BASE_URL` env var
         * or `https://api.islo.dev`.
         */
        baseUrl?: string;
        /** Refresh `refreshMarginSec` seconds before token expiry. Defaults to 60. */
        refreshMarginSec?: number;
    }
}

export class Islo extends FernIslo {
    constructor(options: Islo.Options = {}) {
        const { apiKey: apiKeyOption, exchangedToken, baseUrl, refreshMarginSec, ...clientOptions } = options;
        const resolvedEnvironment = resolveEnvironment(baseUrl);
        const credential = resolveCredential({
            apiKey: apiKeyOption,
            exchangedToken,
            baseUrl: resolvedEnvironment.control,
            refreshMarginSec,
            fetch: options.fetch,
        });

        const controlClient = new FernIslo({
            ...clientOptions,
            environment: resolvedEnvironment,
            apiKey: credential,
        });
        let discoveredUrl: Promise<string> | undefined;
        const resolveComputeUrl = (): Promise<string> => {
            discoveredUrl ??= controlClient.tenants
                .listTenantComputeRegions()
                .then((response) => {
                    const region = response.items.find((entry) => entry.is_default);
                    const url = region?.api_url;
                    if (url) {
                        const parsed = new URL(url);
                        if (["https:", "http:"].includes(parsed.protocol) && parsed.hostname !== "compute.invalid") {
                            return url.replace(/\/+$/, "");
                        }
                    }
                    throw new Error("GET /tenants/regions did not return a default region with a usable api_url");
                })
                .catch((error: unknown) => {
                    discoveredUrl = undefined;
                    throw error;
                });
            return discoveredUrl;
        };
        const fetcher: NonNullable<BaseClientOptions["fetcher"]> = async (args) => {
            if (new URL(args.url).origin === COMPUTE_DISCOVERY_URL) {
                args = { ...args, url: (await resolveComputeUrl()) + args.url.slice(COMPUTE_DISCOVERY_URL.length) };
            }
            return (clientOptions.fetcher ?? defaultFetcher)(args);
        };

        super({
            ...clientOptions,
            environment: resolvedEnvironment,
            apiKey: credential,
            fetcher,
        });
    }
}
