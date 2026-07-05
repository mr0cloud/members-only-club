const {Router} = require("express");
const memberRouter = Router();
const memberController = require("../controllers/memberController");
const { ensureLoggedIn } = require("../middleware/authGuard");

memberRouter.get("/join", ensureLoggedIn, memberController.getJoinForm);
memberRouter.post("/join", ensureLoggedIn, memberController.postJoin);

memberRouter.get("/admin", ensureLoggedIn, memberController.getAdminForm);
memberRouter.post("/admin", ensureLoggedIn, memberController.postAdmin);

module.exports = memberRouter;
