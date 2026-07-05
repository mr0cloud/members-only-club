const {Router} = require("express");
const indexRouter = Router();
const {ensureLoggedIn} = require("../middleware/authGuard");
const msgController = require("../controllers/msgController");

indexRouter.get("/", msgController.getHome);

indexRouter.get("/new-message", ensureLoggedIn, msgController.getNewMessageForm);
indexRouter.post("/new-message", ensureLoggedIn, msgController.postNewMessage);

indexRouter.post("/messages/:id/delete", ensureLoggedIn, msgController.postDeleteMessage);


module.exports = indexRouter;