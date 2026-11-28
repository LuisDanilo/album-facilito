import { Given, When, Then } from 'cucumber';
import { APIClient } from '../support/api-client';

let apiClient: APIClient;

Before(() => {
  apiClient = new APIClient();
});

Given('I have authenticated as a user', async () => {
  await apiClient.login('test@example.com', 'password123');
});

interface DataTableHash {
  hashes: () => Record<string, string>[];
}

When(
  'I send a POST request to "{string}" with:',
  async function (endpoint: string, dataTable: DataTableHash) {
    const data = dataTable.hashes()[0];
    await apiClient.post(endpoint, data);
  }
);

When('I send a GET request to "{string}"', async function (endpoint: string) {
  await apiClient.get(endpoint);
});

Then('the response status should be {int}', async function (statusCode: number) {
  const status = await apiClient.getStatus();
  if (status !== statusCode) {
    throw new Error(`Expected status ${statusCode}, got ${status}`);
  }
});

And('the response should contain album details', async () => {
  const body = await apiClient.getBody();
  if (!body.id || !body.name) {
    throw new Error('Response missing album details');
  }
});

And('the response should contain an album ID', async () => {
  const body = await apiClient.getBody();
  if (!body.id) {
    throw new Error('Response missing album ID');
  }
});

And('the response should contain album details with name {string}', async function (name: string) {
  const body = await apiClient.getBody();
  if (body.name !== name) {
    throw new Error(`Expected album name "${name}", got "${body.name}"`);
  }
});

And('the album should have stickers', async () => {
  const body = await apiClient.getBody();
  if (!body.stickers || !Array.isArray(body.stickers) || body.stickers.length === 0) {
    throw new Error('Album has no stickers');
  }
});
