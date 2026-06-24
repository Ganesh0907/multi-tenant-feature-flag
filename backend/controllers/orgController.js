const Organization = require('../models/Organization');

exports.createOrg = async (req, res) => {
  try {
    const org = await Organization.create({ name: req.body.name });
    res.status(201).json(org);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getOrgs = async (req, res) => {
  try {
    const orgs = await Organization.find().sort({ createdAt: -1 });
    res.json(orgs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};