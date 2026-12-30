import { test, expect } from '@playwright/test';

const posts = 'https://jsonplaceholder.typicode.com/posts';

// GET
test('GET - Read post 25', async ({ request }) => {

  const response = await request.get(posts + '/25');

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.id).toBe(25);
  expect(body.title.length).toBeGreaterThan(0);

  console.log('Post title:', body.title);
});

// POST
test('POST - Create a bug report', async ({ request }) => {

  const data = {
    title: 'Cart total is incorrect',
    body: 'Adding a second item does not update the total.',
    userId: 7
  };

  const response = await request.post(posts, { data });

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.id).toBeGreaterThan(0);
  expect(body).toMatchObject(data);

  console.log('New report ID:', body.id);
});

// PUT
test('PUT - Update report 25', async ({ request }) => {

  const data = {
    id: 25,
    title: 'Checkout issue resolved',
    body: 'Verified that checkout works with two items.',
    userId: 3
  };

  const response = await request.put(posts + '/25', { data });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body).toEqual(data);

  console.log('Updated report:', body.title);
});

// DELETE
test('DELETE - Remove duplicate report 30', async ({ request }) => {

  const response = await request.delete(posts + '/30');

  expect(response.status()).toBe(200);

  expect(await response.json()).toEqual({});

  console.log('Deleted report 30');
});