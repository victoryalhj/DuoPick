'use strict'

require('dotenv').config();
require('./models/db');

const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const cors = require('@koa/cors')

const groupRoutes = require('./routes/groupRoutes');
const walletRoutes = require('./routes/walletRoutes');
const planRoutes = require('./routes/planRoutes');
const archiveRoutes = require('./routes/archiveRoutes');

const app = new Koa();
const PORT = process.env.PORT || 3000;
//Allow the frontend address
const allowedOrigins = new Set([
  'https://duo-pick.vercel.app',
  ...(process.env.NODE_ENV !== 'production' ? ['http://localhost:5173'] : []),
])

app.use(
  cors({
    origin: (ctx) => {
      const origin = ctx.get('Origin');
      return allowedOrigins.has(origin) ? origin : false;
    },
    credentials: true,
  }));
app.use(bodyParser());

app.use(groupRoutes.routes()).use(groupRoutes.allowedMethods());
app.use(walletRoutes.routes()).use(walletRoutes.allowedMethods());
app.use(planRoutes.routes()).use(planRoutes.allowedMethods());
app.use(archiveRoutes.routes()).use(archiveRoutes.allowedMethods());

app.listen(PORT, () => {
  console.log('Server running')
})
