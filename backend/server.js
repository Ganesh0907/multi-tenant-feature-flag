require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const Role = require('./models/Role');

const app = express();
connectDB().then(seedRoles);

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/organizations', require('./routes/orgRoutes'));
app.use('/api/flags', require('./routes/flagRoutes'));
app.use('/api/roles', require('./routes/roleRoutes'));

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);

async function seedRoles() {
  const systemRoles = [
    { name: 'super_admin', description: 'Can create and manage organizations' },
    { name: 'org_admin', description: 'Can manage feature flags for their organization' },
    { name: 'end_user', description: 'Can check whether features are enabled for their organization' }
  ];
  for (const role of systemRoles) {
    await Role.updateOne({ name: role.name }, role, { upsert: true });
  }
}
