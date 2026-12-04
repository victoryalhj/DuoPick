'use strict'

const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    category: String,
    link: String,
    memo: String,
    budget: Number,
    date: String,
    votes: { type: Map, of: String, default: {}, }
  }
)

//code - Invite code
//name - Group name
//pickedId - Selected idea Id
//candidates - idea card candidates
const groupSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    budget: { type: Number },
    pickedId: { type: String },
    members: { type: Array, default: [] },
    candidates: { type: [candidateSchema], default: [] },
    archive: { type: Array, default: [] },
    spends: { type: Array, default: [] },
    shoppingItems: { type: Array, default: [] }
  },
  { timestamps: true }
);



module.exports = mongoose.model('Group', groupSchema);