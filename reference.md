# Reference
## byo
<details><summary><code>client.byo.<a href="/src/api/resources/byo/client/Client.ts">startByoInferenceSetup</a>({ ...params }) -> IsloApi.ByoSetupResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.byo.startByoInferenceSetup({
    source_kind: "databricks"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ByoSetupRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ByoClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.byo.<a href="/src/api/resources/byo/client/Client.ts">getByoInferenceStatus</a>() -> IsloApi.ByoStatusResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.byo.getByoInferenceStatus();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ByoClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## CloudRoles
<details><summary><code>client.cloudRoles.<a href="/src/api/resources/cloudRoles/client/Client.ts">listCloudRoles</a>({ ...params }) -> IsloApi.ListPageCloudRoleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.cloudRoles.listCloudRoles();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListCloudRolesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CloudRolesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.cloudRoles.<a href="/src/api/resources/cloudRoles/client/Client.ts">createCloudRole</a>({ ...params }) -> IsloApi.CloudRoleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.cloudRoles.createCloudRole({
    provider: "aws",
    role_arn: "role_arn"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CloudRoleCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CloudRolesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.cloudRoles.<a href="/src/api/resources/cloudRoles/client/Client.ts">getCloudRole</a>({ ...params }) -> IsloApi.CloudRoleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.cloudRoles.getCloudRole({
    role_id: "role_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetCloudRoleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CloudRolesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.cloudRoles.<a href="/src/api/resources/cloudRoles/client/Client.ts">deleteCloudRole</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.cloudRoles.deleteCloudRole({
    role_id: "role_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteCloudRoleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CloudRolesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.cloudRoles.<a href="/src/api/resources/cloudRoles/client/Client.ts">updateCloudRole</a>({ ...params }) -> IsloApi.CloudRoleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.cloudRoles.updateCloudRole({
    role_id: "role_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CloudRoleUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CloudRolesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## ComputeEvents
<details><summary><code>client.computeEvents.<a href="/src/api/resources/computeEvents/client/Client.ts">getComputeEvent</a>({ ...params }) -> IsloApi.ComputeEventDetailResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.computeEvents.getComputeEvent({
    command_id: "command_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetComputeEventRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ComputeEventsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## ContainerRegistries
<details><summary><code>client.containerRegistries.<a href="/src/api/resources/containerRegistries/client/Client.ts">listContainerRegistries</a>() -> IsloApi.ListPageContainerRegistryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.containerRegistries.listContainerRegistries();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ContainerRegistriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.containerRegistries.<a href="/src/api/resources/containerRegistries/client/Client.ts">createContainerRegistry</a>({ ...params }) -> IsloApi.ContainerRegistryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.containerRegistries.createContainerRegistry({
    cloud_role_id: "cloud_role_id",
    provider: "ecr",
    region: "region",
    registry_host: "registry_host"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ContainerRegistryCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ContainerRegistriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.containerRegistries.<a href="/src/api/resources/containerRegistries/client/Client.ts">getContainerRegistry</a>({ ...params }) -> IsloApi.ContainerRegistryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.containerRegistries.getContainerRegistry({
    id: "id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetContainerRegistryRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ContainerRegistriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.containerRegistries.<a href="/src/api/resources/containerRegistries/client/Client.ts">deleteContainerRegistry</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.containerRegistries.deleteContainerRegistry({
    id: "id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteContainerRegistryRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ContainerRegistriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.containerRegistries.<a href="/src/api/resources/containerRegistries/client/Client.ts">updateContainerRegistry</a>({ ...params }) -> IsloApi.ContainerRegistryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.containerRegistries.updateContainerRegistry({
    id: "id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ContainerRegistryUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ContainerRegistriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Credits
<details><summary><code>client.credits.<a href="/src/api/resources/credits/client/Client.ts">getCreditBalance</a>() -> IsloApi.CreditBalance</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return the tenant's available prepaid credit balance in cents.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.credits.getCreditBalance();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `CreditsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Environments
<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">listEnvironments</a>({ ...params }) -> core.Page&lt;IsloApi.EnvironmentListItem, IsloApi.ListPageEnvironmentListItem&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.environments.listEnvironments();
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.environments.listEnvironments();
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListEnvironmentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">createEnvironment</a>({ ...params }) -> IsloApi.EnvironmentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.createEnvironment({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.EnvironmentCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">getEnvironment</a>({ ...params }) -> IsloApi.EnvironmentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.getEnvironment({
    environment_ref: "environment_ref"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetEnvironmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">deleteEnvironment</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.deleteEnvironment({
    environment_ref: "environment_ref"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteEnvironmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">updateEnvironment</a>({ ...params }) -> IsloApi.EnvironmentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.updateEnvironment({
    environment_ref: "environment_ref"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.EnvironmentUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">setDefaultEnvironment</a>({ ...params }) -> IsloApi.EnvironmentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.setDefaultEnvironment({
    environment_ref: "environment_ref"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.SetDefaultEnvironmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.environments.<a href="/src/api/resources/environments/client/Client.ts">unsetDefaultEnvironment</a>({ ...params }) -> IsloApi.EnvironmentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.environments.unsetDefaultEnvironment({
    environment_ref: "environment_ref"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UnsetDefaultEnvironmentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EnvironmentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Factories
<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactories</a>() -> IsloApi.ListPageFactoryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactories();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">createFactory</a>({ ...params }) -> IsloApi.FactoryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.createFactory({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.FactoryCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listTenantFactoryLineRuns</a>({ ...params }) -> IsloApi.ListPageLineRunSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listTenantFactoryLineRuns();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListTenantFactoryLineRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listTenantFactoryLineRunFacets</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listTenantFactoryLineRunFacets();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListTenantFactoryLineRunFacetsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listTenantFactoryLines</a>({ ...params }) -> IsloApi.ListPageLineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listTenantFactoryLines();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListTenantFactoryLinesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoriesOverview</a>() -> IsloApi.FactoryOverview</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoriesOverview();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactory</a>({ ...params }) -> IsloApi.FactoryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactory({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">updateFactory</a>({ ...params }) -> IsloApi.FactoryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.updateFactory({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.FactoryUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">activateFactory</a>({ ...params }) -> IsloApi.FactoryResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.activateFactory({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ActivateFactoryRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryAgentSessions</a>({ ...params }) -> core.Page&lt;IsloApi.AgentSessionListItemResponse, IsloApi.ListPageAgentSessionListItemResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listFactoryAgentSessions({
    factory_id: "factory_id"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listFactoryAgentSessions({
    factory_id: "factory_id"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryAgentSessionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryAgentSession</a>({ ...params }) -> IsloApi.AgentSessionListItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryAgentSession({
    factory_id: "factory_id",
    session_name: "session_name",
    sandbox_id: "sandbox_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryAgentSessionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryAgentSessionEvents</a>({ ...params }) -> IsloApi.ListPageAgentSessionEventResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryAgentSessionEvents({
    factory_id: "factory_id",
    session_name: "session_name",
    sandbox_id: "sandbox_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryAgentSessionEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryAgentTurn</a>({ ...params }) -> IsloApi.FactoryAgentTurnResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryAgentTurn({
    factory_id: "factory_id",
    turn_id: "turn_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryAgentTurnRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryAuditReports</a>({ ...params }) -> IsloApi.ListPageAuditSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryAuditReports({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryAuditReportsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryAuditReport</a>({ ...params }) -> IsloApi.AuditReport</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryAuditReport({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryAuditReportRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">downloadFactoryAuditBundle</a>({ ...params }) -> unknown</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.downloadFactoryAuditBundle({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DownloadFactoryAuditBundleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">verifyFactoryAuditSeal</a>({ ...params }) -> IsloApi.AuditVerification</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.verifyFactoryAuditSeal({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.VerifyFactoryAuditSealRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryJobRuns</a>({ ...params }) -> IsloApi.ListPageJobRunListItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryJobRuns({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryJobRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryJobRunFacets</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryJobRunFacets({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryJobRunFacetsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryJobRunById</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryJobRunById({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryJobRunByIdRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryResourceJobs</a>({ ...params }) -> core.Page&lt;IsloApi.JobListItem, IsloApi.ListPageJobListItem&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listFactoryResourceJobs({
    factory_id: "factory_id"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listFactoryResourceJobs({
    factory_id: "factory_id"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryResourceJobsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryJob</a>({ ...params }) -> IsloApi.JobResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryJob({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryJobRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deleteScopedFactoryJob</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deleteScopedFactoryJob({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteScopedFactoryJobRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deployScopedFactoryJob</a>({ ...params }) -> IsloApi.JobVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deployScopedFactoryJob({
    factory_id: "factory_id",
    name: "name",
    body: {
        manifest: {
            job: {
                name: "name"
            },
            run: {
                tasks: [{
                        name: "name",
                        steps: [{}]
                    }]
            }
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeployScopedFactoryJobRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listScopedFactoryJobRuns</a>({ ...params }) -> core.Page&lt;IsloApi.JobRunListItem, IsloApi.ListPageJobRunListItem&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listScopedFactoryJobRuns({
    factory_id: "factory_id",
    name: "name"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listScopedFactoryJobRuns({
    factory_id: "factory_id",
    name: "name"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListScopedFactoryJobRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">triggerScopedFactoryJobRun</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.triggerScopedFactoryJobRun({
    factory_id: "factory_id",
    name: "name",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.TriggerScopedFactoryJobRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryJobRun</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryJobRun({
    factory_id: "factory_id",
    name: "name",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryJobRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">stopScopedFactoryJobRun</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.stopScopedFactoryJobRun({
    factory_id: "factory_id",
    name: "name",
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.StopScopedFactoryJobRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryJobSchedule</a>({ ...params }) -> IsloApi.JobScheduleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryJobSchedule({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryJobScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deleteScopedFactoryJobSchedule</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deleteScopedFactoryJobSchedule({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteScopedFactoryJobScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">validateScopedFactoryJobManifest</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.validateScopedFactoryJobManifest({
    factory_id: "factory_id",
    name: "name",
    body: {
        manifest: {
            job: {
                name: "name"
            },
            run: {
                tasks: [{
                        name: "name",
                        steps: [{}]
                    }]
            }
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ValidateScopedFactoryJobManifestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listScopedFactoryJobVersions</a>({ ...params }) -> core.Page&lt;IsloApi.JobVersionResponse, IsloApi.ListPageJobVersionResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listScopedFactoryJobVersions({
    factory_id: "factory_id",
    name: "name"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listScopedFactoryJobVersions({
    factory_id: "factory_id",
    name: "name"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListScopedFactoryJobVersionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryJobVersion</a>({ ...params }) -> IsloApi.JobVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryJobVersion({
    factory_id: "factory_id",
    name: "name",
    version_id: "version_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryJobVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryKnowledge</a>({ ...params }) -> core.Page&lt;IsloApi.KnowledgeItemListResponse, IsloApi.ListPageKnowledgeItemListResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listFactoryKnowledge({
    factory_id: "factory_id"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listFactoryKnowledge({
    factory_id: "factory_id"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">createFactoryKnowledge</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.createFactoryKnowledge({
    factory_id: "factory_id",
    body: {
        slug: "slug"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CreateFactoryKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryKnowledgeFacets</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryKnowledgeFacets({
    factory_id: "factory_id",
    fields: ["fields"]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryKnowledgeFacetsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryKnowledgeTags</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryKnowledgeTags({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryKnowledgeTagsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">createFactoryKnowledgeMedia</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.createFactoryKnowledgeMedia({
    file: fs.createReadStream("/path/to/your/file"),
    factory_id: "factory_id",
    item: "item"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.BodyCreateFactoryKnowledgeMedia` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryKnowledge</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryKnowledge({
    factory_id: "factory_id",
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deleteFactoryKnowledge</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deleteFactoryKnowledge({
    factory_id: "factory_id",
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteFactoryKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">updateFactoryKnowledge</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.updateFactoryKnowledge({
    factory_id: "factory_id",
    identifier: "identifier",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UpdateFactoryKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryKnowledgeContent</a>({ ...params }) -> unknown</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryKnowledgeContent({
    factory_id: "factory_id",
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryKnowledgeContentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">putFactoryKnowledgeContent</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.putFactoryKnowledgeContent({
    file: fs.createReadStream("/path/to/your/file"),
    factory_id: "factory_id",
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.BodyPutFactoryKnowledgeContent` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">restoreFactoryKnowledgeVersion</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.restoreFactoryKnowledgeVersion({
    factory_id: "factory_id",
    identifier: "identifier",
    body: {
        version_number: 1
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RestoreFactoryKnowledgeVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryKnowledgeVersions</a>({ ...params }) -> core.Page&lt;IsloApi.KnowledgeVersionListResponse, IsloApi.ListPageKnowledgeVersionListResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listFactoryKnowledgeVersions({
    factory_id: "factory_id",
    identifier: "identifier"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listFactoryKnowledgeVersions({
    factory_id: "factory_id",
    identifier: "identifier"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryKnowledgeVersionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryKnowledgeVersion</a>({ ...params }) -> IsloApi.KnowledgeVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryKnowledgeVersion({
    factory_id: "factory_id",
    identifier: "identifier",
    version_number: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryKnowledgeVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryKnowledgeVersionContent</a>({ ...params }) -> unknown</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryKnowledgeVersionContent({
    factory_id: "factory_id",
    identifier: "identifier",
    version_number: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryKnowledgeVersionContentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryLineRunsAcrossLines</a>({ ...params }) -> IsloApi.ListPageLineRunSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryLineRunsAcrossLines({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLineRunsAcrossLinesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryResourceLineRunFacets</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryResourceLineRunFacets({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryResourceLineRunFacetsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryResourceLatestLineRuns</a>({ ...params }) -> IsloApi.ListPageLatestLineRunSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.listFactoryResourceLatestLineRuns({
    factory_id: "factory_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryResourceLatestLineRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">renameScopedFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.renameScopedFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {
        name: "name"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RenameScopedFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">askScopedFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.askScopedFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {
        message: "message"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.AskScopedFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryLineRunConversation</a>({ ...params }) -> IsloApi.LineRunConversation</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryLineRunConversation({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryLineRunConversationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryLineRunDebug</a>({ ...params }) -> IsloApi.LineRunDebugResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryLineRunDebug({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryLineRunDebugRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listScopedFactoryLineRunEvents</a>({ ...params }) -> core.Page&lt;IsloApi.LineEventResponse, IsloApi.ListPageLineEventResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listScopedFactoryLineRunEvents({
    factory_id: "factory_id",
    run_id: "run_id"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listScopedFactoryLineRunEvents({
    factory_id: "factory_id",
    run_id: "run_id"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListScopedFactoryLineRunEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">stopScopedFactoryChatReply</a>({ ...params }) -> IsloApi.LineRunConversation</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.stopScopedFactoryChatReply({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.StopScopedFactoryChatReplyRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getMyFactoryLineRunMembership</a>({ ...params }) -> IsloApi.CollaboratorMembership</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getMyFactoryLineRunMembership({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetMyFactoryLineRunMembershipRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">joinFactoryLineRun</a>({ ...params }) -> IsloApi.CollaboratorMembership</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.joinFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.JoinFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">leaveFactoryLineRun</a>({ ...params }) -> IsloApi.CollaboratorMembership</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.leaveFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.LeaveFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">postScopedFactoryLineRunMessage</a>({ ...params }) -> IsloApi.LineRunMessageAccepted</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.postScopedFactoryLineRunMessage({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.PostScopedFactoryLineRunMessageRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">askScopedFactoryLineRunQuestion</a>({ ...params }) -> IsloApi.QuestionItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.askScopedFactoryLineRunQuestion({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {
        questions: [{
                id: "id",
                kind: "single_choice",
                options: [{
                        id: "id",
                        label: "label"
                    }],
                prompt: "prompt"
            }]
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.AskScopedFactoryLineRunQuestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">dismissScopedFactoryLineRunQuestion</a>({ ...params }) -> IsloApi.QuestionItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.dismissScopedFactoryLineRunQuestion({
    factory_id: "factory_id",
    run_id: "run_id",
    question_id: "question_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DismissScopedFactoryLineRunQuestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">retryScopedFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.retryScopedFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RetryScopedFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">steerScopedFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.steerScopedFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.SteerScopedFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">stopScopedFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.stopScopedFactoryLineRun({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.StopScopedFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">postScopedFactoryLineRunSurface</a>({ ...params }) -> IsloApi.SurfaceEventResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.postScopedFactoryLineRunSurface({
    factory_id: "factory_id",
    run_id: "run_id",
    body: {
        label: "label",
        sandbox: {
            name: "name",
            region: "region"
        },
        target: {
            kind: "knowledge",
            slug: "slug"
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.PostScopedFactoryLineRunSurfaceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listFactoryResourceLines</a>({ ...params }) -> core.Page&lt;IsloApi.LineResponse, IsloApi.ListPageLineResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listFactoryResourceLines({
    factory_id: "factory_id"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listFactoryResourceLines({
    factory_id: "factory_id"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryResourceLinesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryLine</a>({ ...params }) -> IsloApi.LineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryLine({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deleteScopedFactoryLine</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deleteScopedFactoryLine({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteScopedFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">updateScopedFactoryLine</a>({ ...params }) -> IsloApi.LineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.updateScopedFactoryLine({
    factory_id: "factory_id",
    name: "name",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UpdateScopedFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deployScopedFactoryLine</a>({ ...params }) -> IsloApi.LineVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deployScopedFactoryLine({
    factory_id: "factory_id",
    name: "name",
    body: {
        manifest: {
            line: {
                name: "name"
            },
            stages: [{
                    id: "id"
                }]
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeployScopedFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listScopedFactoryLineRuns</a>({ ...params }) -> core.Page&lt;IsloApi.LineRunSummary, IsloApi.ListPageLineRunSummary&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listScopedFactoryLineRuns({
    factory_id: "factory_id",
    name: "name"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listScopedFactoryLineRuns({
    factory_id: "factory_id",
    name: "name"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListScopedFactoryLineRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">triggerScopedFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.triggerScopedFactoryLineRun({
    factory_id: "factory_id",
    name: "name",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.TriggerScopedFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getScopedFactoryLineSchedule</a>({ ...params }) -> IsloApi.LineScheduleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getScopedFactoryLineSchedule({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetScopedFactoryLineScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">upsertScopedFactoryLineSchedule</a>({ ...params }) -> IsloApi.LineScheduleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.upsertScopedFactoryLineSchedule({
    factory_id: "factory_id",
    name: "name",
    body: {
        cron: "cron"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UpsertScopedFactoryLineScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deleteScopedFactoryLineSchedule</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deleteScopedFactoryLineSchedule({
    factory_id: "factory_id",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteScopedFactoryLineScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">validateScopedFactoryLineManifest</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.validateScopedFactoryLineManifest({
    factory_id: "factory_id",
    name: "name",
    body: {
        manifest: {
            line: {
                name: "name"
            },
            stages: [{
                    id: "id"
                }]
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ValidateScopedFactoryLineManifestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">listScopedFactoryLineVersions</a>({ ...params }) -> core.Page&lt;IsloApi.LineVersionResponse, IsloApi.ListPageLineVersionResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.factories.listScopedFactoryLineVersions({
    factory_id: "factory_id",
    name: "name"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.factories.listScopedFactoryLineVersions({
    factory_id: "factory_id",
    name: "name"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListScopedFactoryLineVersionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">getFactoryLineSuggestions</a>({ ...params }) -> IsloApi.ListPageLineSuggestionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.getFactoryLineSuggestions({
    factory: "factory"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryLineSuggestionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deployFactoryLineSuggestions</a>({ ...params }) -> IsloApi.LineSuggestionBatchResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deployFactoryLineSuggestions({
    factory: "factory",
    lines: [{
            key: "key"
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.LineSuggestionBatchRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">deployFactoryLineSuggestion</a>({ ...params }) -> IsloApi.LineSuggestionDeployResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.deployFactoryLineSuggestion({
    factory: "factory",
    key: "key",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeployFactoryLineSuggestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factories.<a href="/src/api/resources/factories/client/Client.ts">previewFactoryLineSuggestion</a>({ ...params }) -> IsloApi.LineSuggestionPreviewResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factories.previewFactoryLineSuggestion({
    factory: "factory",
    key: "key",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.PreviewFactoryLineSuggestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoriesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Agents
<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">listTenantConversationSummaries</a>({ ...params }) -> IsloApi.ListPageConversationSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.listTenantConversationSummaries();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListTenantConversationSummariesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">acknowledgeAgentChatRead</a>({ ...params }) -> IsloApi.ConversationReadState</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.acknowledgeAgentChatRead({
    run_id: "run_id",
    version: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ConversationReadRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">getTenantAgentChatHistory</a>({ ...params }) -> IsloApi.ListPageAgentChatHistoryItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.getTenantAgentChatHistory({
    factory: "factory"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetTenantAgentChatHistoryRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">startTenantAgentConversation</a>({ ...params }) -> IsloApi.TenantAgentConversationResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.startTenantAgentConversation({
    factory: "factory",
    harness: "codex",
    model: "model"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.TenantAgentConversationCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">deleteTenantAgentChat</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.deleteTenantAgentChat({
    factory: "factory",
    region: "region",
    sandbox_name: "sandbox_name",
    session_name: "session_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteTenantAgentChatRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">updateTenantAgentChat</a>({ ...params }) -> IsloApi.AgentChatHistoryItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.updateTenantAgentChat({
    factory: "factory",
    region: "region",
    sandbox_name: "sandbox_name",
    session_name: "session_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.AgentChatUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">getFactoryAgentSuggestions</a>({ ...params }) -> IsloApi.ListPageAgentSuggestionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.getFactoryAgentSuggestions({
    factory: "factory"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryAgentSuggestionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">listFactoryAgents</a>({ ...params }) -> IsloApi.ListPageAnnotatedUnionPromptAgentResponseScriptAgentResponseDecisionAgentResponseFieldInfoAnnotationNoneTypeRequiredTrueDiscriminatorType</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.listFactoryAgents({
    factory: "factory"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryAgentsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">createFactoryAgent</a>({ ...params }) -> IsloApi.CreateFactoryAgentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.createFactoryAgent({
    factory: "factory",
    body: {
        type: "decision",
        machine: "machine",
        name: "name",
        questions: {
            "key": {
                type: "choice",
                criteria: {
                    "key": "value"
                },
                instructions: "instructions"
            }
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CreateFactoryAgentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">validateFactoryAgent</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.validateFactoryAgent({
    factory: "factory",
    body: {
        type: "decision",
        machine: "machine",
        name: "name",
        questions: {
            "key": {
                type: "choice",
                criteria: {
                    "key": "value"
                },
                instructions: "instructions"
            }
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ValidateFactoryAgentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">getFactoryAgent</a>({ ...params }) -> IsloApi.GetFactoryAgentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.getFactoryAgent({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryAgentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">deleteFactoryAgent</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.deleteFactoryAgent({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteFactoryAgentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">updateFactoryAgent</a>({ ...params }) -> IsloApi.UpdateFactoryAgentResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.updateFactoryAgent({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.AgentPatch` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.agents.<a href="/src/api/resources/agents/client/Client.ts">getTenantAgentChatInputs</a>({ ...params }) -> IsloApi.AgentChatInputsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.agents.getTenantAgentChatInputs({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetTenantAgentChatInputsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `AgentsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Changes
<details><summary><code>client.changes.<a href="/src/api/resources/changes/client/Client.ts">updateFactoryChangePhase</a>({ ...params }) -> IsloApi.FactoryChangeState</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.changes.updateFactoryChangePhase({
    factory_id: "factory_id",
    change_id: "change_id",
    expected_phase: "proposed",
    idempotency_key: "idempotency_key",
    phase: "proposed"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ChangePhaseUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ChangesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Events
<details><summary><code>client.events.<a href="/src/api/resources/events/client/Client.ts">emitFactoryEvent</a>({ ...params }) -> IsloApi.IsloCloudEventOutput</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.events.emitFactoryEvent({
    factory_id: "factory_id",
    data: {
        "key": "value"
    },
    idempotency_key: "idempotency_key",
    type: "type"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.EventEmitRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EventsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Machines
<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">listFactoryMachines</a>({ ...params }) -> core.Page&lt;IsloApi.MachineResponse, IsloApi.ListPageMachineResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.machines.listFactoryMachines({
    factory: "factory"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.machines.listFactoryMachines({
    factory: "factory"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryMachinesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">createFactoryMachine</a>({ ...params }) -> IsloApi.MachineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.machines.createFactoryMachine({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.MachineCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">getFactoryMachineActivity</a>({ ...params }) -> IsloApi.MachineActivity</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.machines.getFactoryMachineActivity({
    factory: "factory"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryMachineActivityRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">getFactoryMachine</a>({ ...params }) -> IsloApi.MachineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.machines.getFactoryMachine({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryMachineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">deleteFactoryMachine</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.machines.deleteFactoryMachine({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteFactoryMachineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">updateFactoryMachine</a>({ ...params }) -> IsloApi.MachineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.machines.updateFactoryMachine({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.MachineUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">buildFactoryMachine</a>({ ...params }) -> IsloApi.MachineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.machines.buildFactoryMachine({
    factory: "factory",
    name: "name",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.BuildFactoryMachineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.machines.<a href="/src/api/resources/machines/client/Client.ts">listFactoryMachineBuilds</a>({ ...params }) -> IsloApi.ListPageMachineBuild</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.machines.listFactoryMachineBuilds({
    factory: "factory",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryMachineBuildsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `MachinesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## factory
<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">listFactoryLineRuns</a>({ ...params }) -> IsloApi.ListPageLineRunSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.listFactoryLineRuns();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLineRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">listFactoryLineRunFacets</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.listFactoryLineRunFacets({
    fields: ["fields"]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLineRunFacetsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">listFactoryLatestLineRuns</a>({ ...params }) -> IsloApi.ListPageLatestLineRunSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.listFactoryLatestLineRuns();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLatestLineRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">getFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.getFactoryLineRun({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">renameFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.renameFactoryLineRun({
    run_id: "run_id",
    body: {
        name: "name"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RenameFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">askFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.askFactoryLineRun({
    run_id: "run_id",
    body: {
        message: "message"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.AskFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">getFactoryLineRunConversation</a>({ ...params }) -> IsloApi.LineRunConversation</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.getFactoryLineRunConversation({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryLineRunConversationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">getFactoryLineRunDebug</a>({ ...params }) -> IsloApi.LineRunDebugResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Per-stage and per-step diagnostics for one line run, including the last failed stage attempt's first failing step, each step's exit code and output tails, and the sandbox environment each stage ran in.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.getFactoryLineRunDebug({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryLineRunDebugRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">listFactoryLineRunEvents</a>({ ...params }) -> IsloApi.ListPageLineEventResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.listFactoryLineRunEvents({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLineRunEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">stopFactoryChatReply</a>({ ...params }) -> IsloApi.LineRunConversation</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.stopFactoryChatReply({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.StopFactoryChatReplyRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">getMyTenantLineRunMembership</a>({ ...params }) -> IsloApi.CollaboratorMembership</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.getMyTenantLineRunMembership({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetMyTenantLineRunMembershipRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">joinTenantLineRun</a>({ ...params }) -> IsloApi.CollaboratorMembership</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.joinTenantLineRun({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.JoinTenantLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">leaveTenantLineRun</a>({ ...params }) -> IsloApi.CollaboratorMembership</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.leaveTenantLineRun({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.LeaveTenantLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">postFactoryLineRunMessage</a>({ ...params }) -> IsloApi.LineRunMessageAccepted</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.postFactoryLineRunMessage({
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.PostFactoryLineRunMessageRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">askFactoryLineRunQuestion</a>({ ...params }) -> IsloApi.QuestionItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.askFactoryLineRunQuestion({
    run_id: "run_id",
    body: {
        questions: [{
                id: "id",
                kind: "single_choice",
                options: [{
                        id: "id",
                        label: "label"
                    }],
                prompt: "prompt"
            }]
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.AskFactoryLineRunQuestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">dismissFactoryLineRunQuestion</a>({ ...params }) -> IsloApi.QuestionItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.dismissFactoryLineRunQuestion({
    run_id: "run_id",
    question_id: "question_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DismissFactoryLineRunQuestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">retryFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.retryFactoryLineRun({
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RetryFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">steerFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.steerFactoryLineRun({
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.SteerFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">stopFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.stopFactoryLineRun({
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.StopFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">postFactoryLineRunSurface</a>({ ...params }) -> IsloApi.SurfaceEventResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.postFactoryLineRunSurface({
    run_id: "run_id",
    body: {
        label: "label",
        sandbox: {
            name: "name",
            region: "region"
        },
        target: {
            kind: "knowledge",
            slug: "slug"
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.PostFactoryLineRunSurfaceRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">listFactoryLines</a>({ ...params }) -> IsloApi.ListPageLineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.listFactoryLines();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLinesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">getFactoryLine</a>({ ...params }) -> IsloApi.LineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.getFactoryLine({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">deleteFactoryLine</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.deleteFactoryLine({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">updateFactoryLine</a>({ ...params }) -> IsloApi.LineResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.updateFactoryLine({
    name: "name",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UpdateFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">deployFactoryLine</a>({ ...params }) -> IsloApi.LineVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.deployFactoryLine({
    name: "name",
    body: {
        manifest: {
            line: {
                name: "name"
            },
            stages: [{
                    id: "id"
                }]
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeployFactoryLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">listFactoryLineRunsForLine</a>({ ...params }) -> IsloApi.ListPageLineRunSummary</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.listFactoryLineRunsForLine({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLineRunsForLineRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">triggerFactoryLineRun</a>({ ...params }) -> IsloApi.LineRunDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.triggerFactoryLineRun({
    name: "name",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.TriggerFactoryLineRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">getFactoryLineSchedule</a>({ ...params }) -> IsloApi.LineScheduleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.getFactoryLineSchedule({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetFactoryLineScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">upsertFactoryLineSchedule</a>({ ...params }) -> IsloApi.LineScheduleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.upsertFactoryLineSchedule({
    name: "name",
    body: {
        cron: "cron"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UpsertFactoryLineScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">deleteFactoryLineSchedule</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.deleteFactoryLineSchedule({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteFactoryLineScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">validateFactoryLineManifest</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.validateFactoryLineManifest({
    name: "name",
    body: {
        manifest: {
            line: {
                name: "name"
            },
            stages: [{
                    id: "id"
                }]
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ValidateFactoryLineManifestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.factory.<a href="/src/api/resources/factory/client/Client.ts">listFactoryLineVersions</a>({ ...params }) -> IsloApi.ListPageLineVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.factory.listFactoryLineVersions({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListFactoryLineVersionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `FactoryClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## gateway-profiles
<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">listGatewayProfiles</a>() -> IsloApi.ListPageGatewayProfileResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.listGatewayProfiles();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">createGatewayProfile</a>({ ...params }) -> IsloApi.GatewayProfileResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.createGatewayProfile({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GatewayProfileCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">getGatewayProfile</a>({ ...params }) -> IsloApi.GatewayProfileDetailResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get a gateway profile with rules by profile ID or name.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.getGatewayProfile({
    profile_id: "profile_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetGatewayProfileRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">deleteGatewayProfile</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.deleteGatewayProfile({
    profile_id: "profile_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteGatewayProfileRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">updateGatewayProfile</a>({ ...params }) -> IsloApi.GatewayProfileResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.updateGatewayProfile({
    profile_id: "profile_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GatewayProfileUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">createGatewayRule</a>({ ...params }) -> IsloApi.GatewayRuleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.createGatewayRule({
    profile_id: "profile_id",
    host_pattern: "host_pattern"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GatewayRuleCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">reorderGatewayRules</a>({ ...params }) -> IsloApi.GatewayRuleResponse[]</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.reorderGatewayRules({
    profile_id: "profile_id",
    rules: [{
            priority: 1,
            rule_id: "rule_id"
        }]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RuleReorderRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">deleteGatewayRule</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.deleteGatewayRule({
    profile_id: "profile_id",
    rule_id: "rule_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteGatewayRuleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.gatewayProfiles.<a href="/src/api/resources/gatewayProfiles/client/Client.ts">updateGatewayRule</a>({ ...params }) -> IsloApi.GatewayRuleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.gatewayProfiles.updateGatewayRule({
    profile_id: "profile_id",
    rule_id: "rule_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GatewayRuleUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `GatewayProfilesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## inference
<details><summary><code>client.inference.<a href="/src/api/resources/inference/client/Client.ts">listInferenceModels</a>() -> IsloApi.InferenceModelsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.inference.listInferenceModels();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `InferenceClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## integrations
<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listIntegrations</a>() -> IsloApi.ListPageIntegrationStatus</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the integrations the user/tenant has connected.

Includes preset providers (from the configured providers) and tenant-scoped
custom outbound apps (filtered out of Descope's load_all_applications).
Returns one entry per connected (provider, scope, auth_type) slot, so a
provider with both a personal api_key and a personal oauth token will
appear twice. A workspace grant whose installation was not finalized is
also emitted, with ``connected=false`` and ``requires_reconnection=true``,
so it can be reconnected or disconnected; always check ``connected``.
Other disconnected slots are not emitted; clients that need a list of
available-but-not-connected providers should call
``GET /integrations/providers`` instead.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.listIntegrations();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">connectAtlassianForge</a>() -> IsloApi.JiraForgeConnectResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.connectAtlassianForge();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">confirmAtlassianForgePairCode</a>() -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.confirmAtlassianForgePairCode();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">previewAtlassianForgePairCode</a>() -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.previewAtlassianForgePairCode();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">generateAtlassianForgePairingCode</a>() -> IsloApi.JiraGeneratedCodeResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.generateAtlassianForgePairingCode();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">confirmAtlassianForgePendingPairing</a>({ ...params }) -> IsloApi.JiraSiteResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.confirmAtlassianForgePendingPairing({
    pairing_id: "pairing_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.JiraPendingRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">previewAtlassianForgePendingPairing</a>({ ...params }) -> IsloApi.JiraTenantPairPreviewResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.previewAtlassianForgePendingPairing({
    pairing_id: "pairing_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.JiraPendingRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listAtlassianForgeSites</a>({ ...params }) -> IsloApi.ListPageJiraSiteResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.listAtlassianForgeSites();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListAtlassianForgeSitesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">disconnectAtlassianForgeSite</a>({ ...params }) -> IsloApi.JiraSiteDisconnectResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.disconnectAtlassianForgeSite({
    public_id: "public_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DisconnectAtlassianForgeSiteRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listCustomServices</a>() -> IsloApi.ListPageCustomService</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List custom service definitions in the current tenant (catalog view).

Returns every custom Descope app belonging to the tenant regardless of
connection status, so the Add Integration picker can surface them for
any tenant member to connect to. Connection state (per-user/per-workspace
tokens) lives on ``GET /integrations``; this endpoint is purely the
service catalog.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.listCustomServices();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">createCustomService</a>({ ...params }) -> IsloApi.CustomServiceCreateResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a tenant-scoped custom Descope outbound app.

Returns the ``app_id`` so the frontend can immediately kick off the
connect flow (OAuth) or surface the API key form. Presets do not pass
through this endpoint -- their app ids come straight from
``GET /integrations/providers``.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.createCustomService({
    custom: {
        name: "name",
        slug: "slug"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CustomServiceCreateRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">disconnectCustomIntegration</a>({ ...params }) -> Record&lt;string, unknown&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Disconnect a custom integration by its stable provider slug.

The provider is resolved only within the authenticated tenant's custom
service catalog, so callers cannot target another workspace. ``scope`` selects
which side's tokens to revoke (per-user vs tenant-wide);
``delete_app=true`` removes the Descope app entirely (affects every user in
the workspace).
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.disconnectCustomIntegration({
    provider: "provider"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DisconnectCustomIntegrationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listGitlabProjects</a>({ ...params }) -> IsloApi.ListPageGitLabProject</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List the connected group's projects the Islo bot can push to.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.listGitlabProjects();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListGitlabProjectsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">getIntegrationManagerTargets</a>() -> IsloApi.ManagerFactoryTarget[]</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.getIntegrationManagerTargets();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">setIntegrationManagerTarget</a>({ ...params }) -> IsloApi.ManagerFactoryTarget</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.setIntegrationManagerTarget({
    installation_id: "installation_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ManagerFactoryTargetUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listIntegrationProviders</a>() -> IsloApi.ListPageIntegrationProvider</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return the integration providers available to connect from Islo, including the supported authentication methods and connection scopes.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.listIntegrationProviders();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listIntegrationTriggerEvents</a>({ ...params }) -> core.Page&lt;IsloApi.TriggerEventSummary, IsloApi.TriggerEventPage&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.integrations.listIntegrationTriggerEvents();
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.integrations.listIntegrationTriggerEvents();
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListIntegrationTriggerEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">getIntegrationTriggerEvent</a>({ ...params }) -> IsloApi.TriggerEventDetail</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.getIntegrationTriggerEvent({
    event_id: "event_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetIntegrationTriggerEventRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listIntegrationTriggers</a>() -> IsloApi.ListPageTriggerCatalogItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.listIntegrationTriggers();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">listConnectedIntegrationTriggers</a>() -> IsloApi.ListPageTriggerCatalogItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.listConnectedIntegrationTriggers();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">getIntegrationTrigger</a>({ ...params }) -> IsloApi.TriggerCatalogItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.getIntegrationTrigger({
    provider: "provider",
    trigger_name: "trigger_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetIntegrationTriggerRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">getIntegrationStatus</a>({ ...params }) -> IsloApi.IntegrationDetailResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the detailed status of a specific integration.

Returns both user-level and tenant-level connection status independently.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.getIntegrationStatus({
    provider: "provider"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetIntegrationStatusRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.integrations.<a href="/src/api/resources/integrations/client/Client.ts">disconnectIntegration</a>({ ...params }) -> Record&lt;string, unknown&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Disconnect/revoke an integration.

Args:
    provider: Provider name
    level: Which level to disconnect (USER or TENANT)
    auth_type: Optional. Defaults to provider's primary type.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.integrations.disconnectIntegration({
    provider: "provider"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DisconnectIntegrationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `IntegrationsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## JobRuns
<details><summary><code>client.jobRuns.<a href="/src/api/resources/jobRuns/client/Client.ts">listAllJobRuns</a>({ ...params }) -> core.Page&lt;IsloApi.JobRunListItem, IsloApi.ListPageJobRunListItem&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.jobRuns.listAllJobRuns();
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.jobRuns.listAllJobRuns();
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListAllJobRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobRunsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobRuns.<a href="/src/api/resources/jobRuns/client/Client.ts">listJobRunFacets</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobRuns.listJobRunFacets({
    fields: ["fields"]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListJobRunFacetsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobRunsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobRuns.<a href="/src/api/resources/jobRuns/client/Client.ts">getJobRunById</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobRuns.getJobRunById({
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetJobRunByIdRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobRunsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## jobs
<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">listJobs</a>({ ...params }) -> core.Page&lt;IsloApi.JobListItem, IsloApi.ListPageJobListItem&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.jobs.listJobs();
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.jobs.listJobs();
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListJobsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">getJob</a>({ ...params }) -> IsloApi.JobResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.getJob({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetJobRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">deleteJob</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.deleteJob({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteJobRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">deployJob</a>({ ...params }) -> IsloApi.JobVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.deployJob({
    name: "name",
    body: {
        manifest: {
            job: {
                name: "name"
            },
            run: {
                tasks: [{
                        name: "name",
                        steps: [{}]
                    }]
            }
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeployJobRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">listJobRuns</a>({ ...params }) -> core.Page&lt;IsloApi.JobRunListItem, IsloApi.ListPageJobRunListItem&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.jobs.listJobRuns({
    name: "name"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.jobs.listJobRuns({
    name: "name"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListJobRunsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">triggerJobRun</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.triggerJobRun({
    name: "name",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.TriggerJobRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">getJobRun</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.getJobRun({
    name: "name",
    run_id: "run_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetJobRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">stopJobRun</a>({ ...params }) -> IsloApi.JobRunResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.stopJobRun({
    name: "name",
    run_id: "run_id",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.StopJobRunRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">getJobSchedule</a>({ ...params }) -> IsloApi.JobScheduleResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.getJobSchedule({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetJobScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">deleteJobSchedule</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.deleteJobSchedule({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteJobScheduleRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">validateJobManifest</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.validateJobManifest({
    name: "name",
    body: {
        manifest: {
            job: {
                name: "name"
            },
            run: {
                tasks: [{
                        name: "name",
                        steps: [{}]
                    }]
            }
        }
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ValidateJobManifestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">listJobVersions</a>({ ...params }) -> core.Page&lt;IsloApi.JobVersionResponse, IsloApi.ListPageJobVersionResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.jobs.listJobVersions({
    name: "name"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.jobs.listJobVersions({
    name: "name"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListJobVersionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.jobs.<a href="/src/api/resources/jobs/client/Client.ts">getJobVersion</a>({ ...params }) -> IsloApi.JobVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.jobs.getJobVersion({
    name: "name",
    version_id: "version_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetJobVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `JobsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## knowledge
<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">listKnowledge</a>({ ...params }) -> core.Page&lt;IsloApi.KnowledgeItemListResponse, IsloApi.ListPageKnowledgeItemListResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.knowledge.listKnowledge();
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.knowledge.listKnowledge();
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">createKnowledge</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.createKnowledge({
    slug: "slug"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.KnowledgeItemCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">listKnowledgeFacets</a>({ ...params }) -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.listKnowledgeFacets({
    fields: ["fields"]
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListKnowledgeFacetsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">listKnowledgeTags</a>() -> IsloApi.FacetsResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.listKnowledgeTags();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">createKnowledgeMedia</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.createKnowledgeMedia({
    file: fs.createReadStream("/path/to/your/file"),
    item: "item"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.BodyCreateKnowledgeMedia` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">getKnowledge</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.getKnowledge({
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">deleteKnowledge</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.deleteKnowledge({
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">updateKnowledge</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.updateKnowledge({
    identifier: "identifier",
    body: {}
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UpdateKnowledgeRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">getKnowledgeContent</a>({ ...params }) -> unknown</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.getKnowledgeContent({
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetKnowledgeContentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">putKnowledgeContent</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.putKnowledgeContent({
    file: fs.createReadStream("/path/to/your/file"),
    identifier: "identifier"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.BodyPutKnowledgeContent` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">restoreKnowledgeVersion</a>({ ...params }) -> IsloApi.KnowledgeItemResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.restoreKnowledgeVersion({
    identifier: "identifier",
    body: {
        version_number: 1
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RestoreKnowledgeVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">listKnowledgeVersions</a>({ ...params }) -> core.Page&lt;IsloApi.KnowledgeVersionListResponse, IsloApi.ListPageKnowledgeVersionListResponse&gt;</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const pageableResponse = await client.knowledge.listKnowledgeVersions({
    identifier: "identifier"
});
for await (const item of pageableResponse) {
    console.log(item);
}

// Or you can manually iterate page-by-page
let page = await client.knowledge.listKnowledgeVersions({
    identifier: "identifier"
});
while (page.hasNextPage()) {
    page = await page.getNextPage();
}

// You can also access the underlying response
const response = page.response;

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListKnowledgeVersionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">getKnowledgeVersion</a>({ ...params }) -> IsloApi.KnowledgeVersionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.getKnowledgeVersion({
    identifier: "identifier",
    version_number: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetKnowledgeVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.knowledge.<a href="/src/api/resources/knowledge/client/Client.ts">getKnowledgeVersionContent</a>({ ...params }) -> unknown</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.knowledge.getKnowledgeVersionContent({
    identifier: "identifier",
    version_number: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetKnowledgeVersionContentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `KnowledgeClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## SandboxTemplates
<details><summary><code>client.sandboxTemplates.<a href="/src/api/resources/sandboxTemplates/client/Client.ts">listSandboxTemplates</a>({ ...params }) -> IsloApi.ListPageTemplateListItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxTemplates.listSandboxTemplates();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListSandboxTemplatesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxTemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxTemplates.<a href="/src/api/resources/sandboxTemplates/client/Client.ts">createSandboxTemplate</a>({ ...params }) -> IsloApi.TemplateResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxTemplates.createSandboxTemplate({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.TemplateCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxTemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxTemplates.<a href="/src/api/resources/sandboxTemplates/client/Client.ts">getSandboxTemplate</a>({ ...params }) -> IsloApi.TemplateResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxTemplates.getSandboxTemplate({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetSandboxTemplateRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxTemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxTemplates.<a href="/src/api/resources/sandboxTemplates/client/Client.ts">deleteSandboxTemplate</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxTemplates.deleteSandboxTemplate({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteSandboxTemplateRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxTemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxTemplates.<a href="/src/api/resources/sandboxTemplates/client/Client.ts">updateSandboxTemplate</a>({ ...params }) -> IsloApi.TemplateResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxTemplates.updateSandboxTemplate({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.TemplateUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxTemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxTemplates.<a href="/src/api/resources/sandboxTemplates/client/Client.ts">getSandboxTemplateVersion</a>({ ...params }) -> IsloApi.TemplateResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxTemplates.getSandboxTemplateVersion({
    name: "name",
    version_number: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetSandboxTemplateVersionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxTemplatesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Subscriptions
<details><summary><code>client.subscriptions.<a href="/src/api/resources/subscriptions/client/Client.ts">listProviderSubscriptions</a>({ ...params }) -> IsloApi.ListPageSubscriptionView</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.subscriptions.listProviderSubscriptions();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListProviderSubscriptionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.subscriptions.<a href="/src/api/resources/subscriptions/client/Client.ts">connectClaudeSubscription</a>({ ...params }) -> IsloApi.SubscriptionView</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.subscriptions.connectClaudeSubscription({
    setup_token: "setup_token"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ClaudeConnectRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.subscriptions.<a href="/src/api/resources/subscriptions/client/Client.ts">startCodexSubscription</a>() -> IsloApi.DeviceCodeView</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.subscriptions.startCodexSubscription();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.subscriptions.<a href="/src/api/resources/subscriptions/client/Client.ts">pollCodexSubscription</a>({ ...params }) -> IsloApi.CodexPollView</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.subscriptions.pollCodexSubscription({
    device_auth_id: "device_auth_id",
    user_code: "user_code"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CodexPollRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.subscriptions.<a href="/src/api/resources/subscriptions/client/Client.ts">startGrokSubscription</a>() -> IsloApi.DeviceCodeView</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.subscriptions.startGrokSubscription();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.subscriptions.<a href="/src/api/resources/subscriptions/client/Client.ts">pollGrokSubscription</a>({ ...params }) -> IsloApi.CodexPollView</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.subscriptions.pollGrokSubscription({
    device_auth_id: "device_auth_id",
    user_code: "user_code"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CodexPollRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.subscriptions.<a href="/src/api/resources/subscriptions/client/Client.ts">removeProviderSubscription</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.subscriptions.removeProviderSubscription({
    subscription_id: "subscription_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RemoveProviderSubscriptionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SubscriptionsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## tenants
<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">listClaimableIdentities</a>({ ...params }) -> IsloApi.ListPageClaimableIdentity</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.listClaimableIdentities();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListClaimableIdentitiesTenantsIdentitiesClaimableGetRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">unlinkIdentity</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.unlinkIdentity({
    identity_id: "identity_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UnlinkIdentityTenantsIdentitiesIdentityIdDeleteRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">claimIdentity</a>({ ...params }) -> IsloApi.IdentityPreview</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.claimIdentity({
    identity_id: "identity_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ClaimIdentityTenantsIdentitiesIdentityIdClaimPostRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">previewIdentity</a>({ ...params }) -> IsloApi.IdentityPreview</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.previewIdentity({
    identity_id: "identity_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.PreviewIdentityTenantsIdentitiesIdentityIdPreviewGetRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">listMyIdentitySuggestions</a>({ ...params }) -> IsloApi.ListPageIdentitySuggestionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.listMyIdentitySuggestions();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListMyIdentitySuggestionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">confirmMyIdentitySuggestion</a>({ ...params }) -> IsloApi.IdentitySuggestionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.confirmMyIdentitySuggestion({
    suggestion_id: "suggestion_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ConfirmMyIdentitySuggestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">dismissMyIdentitySuggestion</a>({ ...params }) -> IsloApi.IdentitySuggestionResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.dismissMyIdentitySuggestion({
    suggestion_id: "suggestion_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DismissMyIdentitySuggestionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">listTenantComputeRegions</a>() -> IsloApi.ListPageComputeRegionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return the compute regions the authenticated tenant may use, including the API and WebSocket base URLs for each region.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.listTenantComputeRegions();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.tenants.<a href="/src/api/resources/tenants/client/Client.ts">listTenantUserIdentifiers</a>({ ...params }) -> IsloApi.ListPageUserIdentifierResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.tenants.listTenantUserIdentifiers({
    user_id: "user_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListTenantUserIdentifiersRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `TenantsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## Views
<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">listViews</a>({ ...params }) -> IsloApi.ListPageViewListItem</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.listViews();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListViewsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">createView</a>({ ...params }) -> IsloApi.ViewResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.createView({
    request_id: "request_id",
    slug: "slug",
    title: "title"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ViewCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">viewContract</a>() -> IsloApi.ViewContract</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.viewContract();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">getView</a>({ ...params }) -> IsloApi.ViewResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.getView({
    view: "view"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetViewRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">deleteView</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.deleteView({
    view: "view"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteViewRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">editView</a>({ ...params }) -> IsloApi.ViewResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.editView({
    view: "view",
    revision: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ViewEdit` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">approveView</a>({ ...params }) -> IsloApi.ViewResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.approveView({
    view: "view",
    acknowledge_capabilities: true,
    revision: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ViewApproval` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">viewContent</a>({ ...params }) -> IsloApi.ViewContent</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.viewContent({
    view: "view",
    publication_id: "publication_id",
    revision: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ViewContentRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">pinView</a>({ ...params }) -> IsloApi.ViewPinResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.pinView({
    view: "view",
    pinned: true
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ViewPinUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">publishView</a>({ ...params }) -> IsloApi.ViewResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.publishView({
    view: "view",
    html: "html",
    request_id: "request_id",
    revision: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ViewPublication` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">requestViewApi</a>({ ...params }) -> IsloApi.RequestViewApiResponse</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.requestViewApi({
    view: "view",
    method: "GET",
    path: "path",
    publication_id: "publication_id",
    request_id: "request_id",
    revision: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ViewApiRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">cancelViewApi</a>({ ...params }) -> IsloApi.ViewApiResult</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.cancelViewApi({
    view: "view",
    body: {
        confirmation: "confirmation",
        method: "GET",
        path: "path",
        publication_id: "publication_id",
        request_id: "request_id",
        revision: 1
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CancelViewApiRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.views.<a href="/src/api/resources/views/client/Client.ts">confirmViewApi</a>({ ...params }) -> IsloApi.ViewApiResult</code></summary>
<dl>
<dd>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.views.confirmViewApi({
    view: "view",
    body: {
        confirmation: "confirmation",
        method: "GET",
        path: "path",
        publication_id: "publication_id",
        request_id: "request_id",
        revision: 1
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ConfirmViewApiRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `ViewsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## sandboxes
<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">listSandboxes</a>({ ...params }) -> IsloApi.PaginatedSandboxResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List sandboxes for the authenticated tenant with optional filters and pagination.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.listSandboxes();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListSandboxesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">createSandbox</a>({ ...params }) -> IsloApi.SandboxResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a sandbox from an image, with optional resource limits and a lifecycle policy. The response identifies the new sandbox and its initial status; use the returned name with the get and exec endpoints to check readiness or run commands. A sandbox may still be starting when this request returns, so check its status before depending on work inside it.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.createSandbox({
    image: "ghcr.io/islo-labs/islo-runner:latest",
    lifecycle: {
        auto_resume: "on_activity",
        delete_after: 86400,
        pause_after_idle: 600
    },
    name: "preview-env"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CreateSandboxRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">getSandboxById</a>({ ...params }) -> IsloApi.SandboxResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return details for a sandbox by public ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.getSandboxById({
    id: "id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetSandboxByIdRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">getSandbox</a>({ ...params }) -> IsloApi.SandboxResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get the current status and configuration of a sandbox by name. Use this endpoint after creation to tell when the sandbox is ready, or to read back its image and lifecycle policy. For example, request `GET /sandboxes/preview-env` to inspect the sandbox created in the create example.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.getSandbox({
    sandbox_name: "preview-env"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetSandboxRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">deleteSandbox</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a sandbox and clean up its running VM, if any.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.deleteSandbox({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteSandboxRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">sandboxCreationEvents</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Server-sent events for live sandbox creation progress.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.sandboxCreationEvents({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.SandboxCreationEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">execInSandbox</a>({ ...params }) -> IsloApi.ExecResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Start a command in an existing sandbox and receive an exec ID. The command runs asynchronously, so the response confirms that execution started rather than returning its output. Use the exec ID with the result endpoint to read stdout, stderr, exit code, and final status.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.execInSandbox({
    sandbox_name: "sandbox_name",
    body: {
        command: ["sh", "-lc", "pwd"],
        workdir: "/tmp"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ExecInSandboxRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">execInSandboxStream</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stream command stdout, stderr, and exit events as Server-Sent Events.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.execInSandboxStream({
    sandbox_name: "sandbox_name",
    body: {
        command: ["command"]
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ExecInSandboxStreamRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">getExecResult</a>({ ...params }) -> IsloApi.ExecResultResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Return the captured result for a previously started sandbox command.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.getExecResult({
    sandbox_name: "sandbox_name",
    exec_id: "exec_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetExecResultRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">downloadFile</a>({ ...params }) -> core.BinaryResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Download a file from a sandbox.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.downloadFile({
    sandbox_name: "sandbox_name",
    path: "path"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DownloadFileRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">uploadFile</a>({ ...params }) -> IsloApi.FileUploadStatusResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upload a file to a path inside a sandbox.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.uploadFile({
    file: fs.createReadStream("/path/to/your/file"),
    sandbox_name: "sandbox_name",
    path: "path"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UploadFileRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">downloadArchive</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Download a sandbox directory as an archive.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.downloadArchive({
    sandbox_name: "sandbox_name",
    path: "path"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DownloadArchiveRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">uploadArchive</a>({ ...params }) -> IsloApi.FileUploadStatusResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Upload and extract an archive into a sandbox directory.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.uploadArchive({
    file: fs.createReadStream("/path/to/your/file"),
    sandbox_name: "sandbox_name",
    path: "path"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.UploadArchiveRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">pauseSandbox</a>({ ...params }) -> IsloApi.SandboxResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Pause a running sandbox VM.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.pauseSandbox({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.PauseSandboxRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">resumeSandbox</a>({ ...params }) -> IsloApi.SandboxResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Resume a paused sandbox VM.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.resumeSandbox({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ResumeSandboxRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">listSessions</a>({ ...params }) -> IsloApi.ListSessionsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List persistent shell sessions in a sandbox.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.listSessions({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListSessionsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">createSession</a>({ ...params }) -> IsloApi.CreateSessionResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a persistent shell session in a sandbox.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.createSession({
    sandbox_name: "sandbox_name",
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CreateSessionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">killSession</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Terminate a persistent shell session in a sandbox.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.killSession({
    sandbox_name: "sandbox_name",
    session: "session"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.KillSessionRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.sandboxes.<a href="/src/api/resources/sandboxes/client/Client.ts">stopSandbox</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stop the sandbox VM while keeping the sandbox record available.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sandboxes.stopSandbox({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.StopSandboxRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SandboxesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## shares
<details><summary><code>client.shares.<a href="/src/api/resources/shares/client/Client.ts">listShares</a>({ ...params }) -> IsloApi.ShareResponse[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List active public shares for a sandbox.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.shares.listShares({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListSharesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SharesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.shares.<a href="/src/api/resources/shares/client/Client.ts">createShare</a>({ ...params }) -> IsloApi.ShareResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a temporary public share for a sandbox port.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.shares.createShare({
    sandbox_name: "sandbox_name",
    port: 1
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.CreateShareRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SharesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.shares.<a href="/src/api/resources/shares/client/Client.ts">revokeShare</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Revoke a sandbox port share.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.shares.revokeShare({
    sandbox_name: "sandbox_name",
    share_id: "share_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.RevokeShareRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SharesClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## snapshots
<details><summary><code>client.snapshots.<a href="/src/api/resources/snapshots/client/Client.ts">listSnapshots</a>({ ...params }) -> IsloApi.PaginatedSnapshotResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List all snapshots for the current tenant.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.snapshots.listSnapshots();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListSnapshotsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.snapshots.<a href="/src/api/resources/snapshots/client/Client.ts">createSnapshot</a>({ ...params }) -> IsloApi.SnapshotResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a snapshot from a running sandbox. By default, waits for capture and returns a ready snapshot. Send `Prefer: respond-async` to return immediately with a saving snapshot.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.snapshots.createSnapshot({
    sandbox_name: "sandbox_name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.SnapshotCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.snapshots.<a href="/src/api/resources/snapshots/client/Client.ts">getSnapshot</a>({ ...params }) -> IsloApi.SnapshotResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get snapshot details by name.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.snapshots.getSnapshot({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetSnapshotRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.snapshots.<a href="/src/api/resources/snapshots/client/Client.ts">deleteSnapshot</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Delete a snapshot by name.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.snapshots.deleteSnapshot({
    name: "name"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteSnapshotRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SnapshotsClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

## webhooks
<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">listIncomingWebhooks</a>() -> IsloApi.IncomingWebhook[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List active incoming webhooks for the tenant.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.listIncomingWebhooks();

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">createIncomingWebhook</a>({ ...params }) -> IsloApi.IncomingWebhook</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Create a tenant-scoped incoming webhook receiver. The receiver URL accepts external webhook deliveries and routes them to a resolved sandbox.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.createIncomingWebhook({
    auth: {
        auth_type: "none"
    },
    idempotency: {
        source: "header",
        name: "name"
    },
    name: "name",
    target: {
        target_type: "fixed_sandbox_name",
        sandbox_name: "sandbox_name"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.IncomingWebhookCreate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">getIncomingWebhook</a>({ ...params }) -> IsloApi.IncomingWebhook</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get one incoming webhook by ID.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.getIncomingWebhook({
    webhook_id: "webhook_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetIncomingWebhookRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">deleteIncomingWebhook</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Soft-delete an incoming webhook receiver.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.deleteIncomingWebhook({
    webhook_id: "webhook_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.DeleteIncomingWebhookRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">updateIncomingWebhook</a>({ ...params }) -> IsloApi.IncomingWebhook</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Partially update an incoming webhook receiver. Provided top-level fields replace the existing values.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.updateIncomingWebhook({
    webhook_id: "webhook_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.IncomingWebhookUpdate` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">listWebhookDeliveries</a>({ ...params }) -> IsloApi.WebhookDeliverySummary[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

List delivery events for an incoming webhook, with optional status and date filters.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.listWebhookDeliveries({
    webhook_id: "webhook_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.ListWebhookDeliveriesRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.webhooks.<a href="/src/api/resources/webhooks/client/Client.ts">getWebhookDelivery</a>({ ...params }) -> IsloApi.WebhookDeliveryDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Get full detail for a single webhook delivery event, including a truncated body preview and action attempts.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.webhooks.getWebhookDelivery({
    webhook_id: "webhook_id",
    event_id: "event_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `IsloApi.GetWebhookDeliveryRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WebhooksClient.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

