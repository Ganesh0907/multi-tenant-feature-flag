const FeatureFlag = require('../models/FeatureFlag');

exports.createFlag = async (req, res) => {
  try {
    const { key, enabled } = req.body;
    const orgId = req.user.organization;
    const flag = await FeatureFlag.create({ key, enabled, organization: orgId });
    res.status(201).json(flag);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getFlags = async (req, res) => {
  try {
    const flags = await FeatureFlag.find({ organization: req.user.organization });
    res.json(flags);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateFlag = async (req, res) => {
  try {
    const flag = await FeatureFlag.findOneAndUpdate(
      { _id: req.params.id, organization: req.user.organization },
      { enabled: req.body.enabled },
      { new: true }
    );
    if (!flag) return res.status(404).json({ message: 'Flag not found' });
    res.json(flag);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteFlag = async (req, res) => {
  try {
    const flag = await FeatureFlag.findOneAndDelete({
      _id: req.params.id,
      organization: req.user.organization
    });
    if (!flag) return res.status(404).json({ message: 'Flag not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Public check for End User
exports.checkFlag = async (req, res) => {
  try {
    const { key, organizationId } = req.body;
    const flag = await FeatureFlag.findOne({ key, organization: organizationId });
    if (!flag) return res.status(404).json({ message: 'Flag not found' });
    res.json({ key: flag.key, enabled: flag.enabled });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
