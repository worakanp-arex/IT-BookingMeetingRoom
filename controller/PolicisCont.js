const Policy = require('../model/PoliciesModel');

exports.getPolicies = async (req, res) => {
  try {
    const policies = await Policy.find();
    res.render('admin/policies', {         
      layout: "layouts/admin_layout",
policies });
  } catch (err) {
    res.status(500).send('Error fetching policies');
  }
};

exports.getAllPolicis = async (req, res) => {
  try {
    const policis = await Policy.find().sort({ roomName: 1 });
    res.json(policis);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createPolicy = async (req, res) => {
  try {
    const { title, description } = req.body;
    await Policy.create({ title, description });
    res.redirect('/admin/policies');
  } catch (err) {
    res.status(400).send('Error creating policy');
  }
};

exports.deletePolicy = async (req, res) => {
  try {
    await Policy.findByIdAndDelete(req.params.id);
    res.redirect('/admin/policies'
);
  } catch (err) {
    res.status(500).send('Error deleting policy');
  }
};

exports.updatePolicy = async (req, res) => {
  try {
    const { title, description } = req.body;
    await Policy.findByIdAndUpdate(req.params.id, { title, description });
    res.redirect('/admin/policies');
  } catch (err) {
    res.status(400).send('Error updating policy');
  }
};
