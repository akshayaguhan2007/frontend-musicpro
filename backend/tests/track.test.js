const request = require('supertest');
const express = require('express');
const bodyParser = require('body-parser');

// Simple integration-style tests expect the running server; these are minimal smoke tests
// that can be expanded. They assume a running backend on PORT 5000.

const BASE = 'http://localhost:5000';

describe('Tracks API smoke tests', () => {
  test('GET /api/tracks should return 200', async () => {
    const res = await request(BASE).get('/api/tracks');
    expect([200, 204]).toContain(res.status);
  });

  test('GET /api/tracks/:id for invalid id returns 500 or 404', async () => {
    const res = await request(BASE).get('/api/tracks/000000000000000000000000');
    expect([404, 500]).toContain(res.status);
  });
});
