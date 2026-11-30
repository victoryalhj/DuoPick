const Router = require('@koa/router');
const router = new Router({prefix: '/api/groups'});
const archiveController = require('../controllers/archiveController');

//Create an archived plan
router.post('/:code/archive', archiveController.createArchive);

//Get all archived plans
router.get('/:code/archive', archiveController.getArchive);

//delete an archived plan
router.delete('/:code/archive/:planId', archiveController.deleteArchive);

module.exports = router;