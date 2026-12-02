'use strict'

const Router = require('@koa/router');
const router = new Router({prefix: '/api/groups'});
const planController = require('../controllers/planController');

//Create a plan
router.post('/:code/plan', planController.createPlan);

//Get a plan
router.get('/:code/plan', planController.getPlan);

//delete a plan
router.delete('/:code/plan/:planId', planController.deletePlan);

//post vote
router.post('/:code/plan/:planId/vote', planController.votePlan);

module.exports = router;