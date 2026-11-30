'use strict';

const Groups = require('../models/Groups');

//Extract group code from route parameter 
//Find the group data in mongodb matching the code
exports.createArchive = async (ctx) => {
  try {
    const {code} = ctx.params;
    const group = await Groups.findOne({code});
    
    if(!group) {
      ctx.status = 400;
      ctx.body = {message: 'Group not found'};
      return;
    }
    //Add archived item to group's archive array and save
    group.archive.push(ctx.request.body)
    await group.save();

    ctx.status = 201;
    ctx.body = ctx.request.body;

  }
  catch (error) {
    ctx.status = 400;
    ctx.body = {message: 'Failed to create archive', error: error.message}
  }
}

//Exports async getArchive controller using ctx(req/res) with try/catch block 
//Extract code from route parameter and find the group with same code in Groups 
//If the group does not exist, set http status to 404 and return.
//If the group exist, set http status to 200

exports.getArchive = async (ctx) => {
  try {
    const {code} = ctx.params;
    const group = await Groups.findOne({code});

    if(!group) {
      ctx.status = 404;
      ctx.body = {message: 'Group not found'};
      return;
    }

    ctx.status = 200;
    ctx.body = group.archive;

  } catch (error) {
    ctx.status = 500;
    ctx.body = {message:'Failed to get archive', error: error.message}
  }
}

//removeArchive
exports.deleteArchive = async (ctx) => {
  try {
    const {code, planId} = ctx.params;
    const group = await Groups.findOne({code});

    if (!group) {
      ctx.status = 404;
      ctx.body = {message: 'Group not found'};
      return;
    }

    //Save the archive array length before filtering so we can check if an item was removed
    //Filter out the plan with the matching plaId to remove it from group.archive
    //If the length is unchanged, no matching plan was found so return 404 
    //Other wise, save the updated group document to Mongodb
    const beforeDeleteLength = group.archive.length;
    group.archive = group.archive.filter((item) => item.id !== planId);

    if (group.archive.length === beforeDeleteLength) {
      ctx.status = 404;
      ctx.body = {error: 'Plan not found'};
      return;
    }
    await group.save();
    ctx.status = 200;
    ctx.body = {message: 'Archive removed', archive: group.archive};


  } catch (error) {
    ctx.status = 400;
    ctx.body = {error: error.message}
  }
}
