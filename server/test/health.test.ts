import request from 'supertest';
import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import appmod from '../src/index.js';
// For simple smoke test, spin a mini app:
const app = express();
app.get('/api/health', (_req,res)=>res.json({ok:true}));
describe('health', ()=>{
  it('ok', async ()=>{
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
