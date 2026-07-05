const {getAllMessages, insertMessage, deleteMessage} = require("../db/queries/msgQuery");


async function getHome(req, res){
    const messages = await getAllMessages();
    res.render("index", {messages});
}

function getNewMessageForm(req, res){
    res.render("newMsg");
}

async function postNewMessage(req, res) {
    const {title, msg_content} = req.body;
    await insertMessage({title, msg_content, user_id: req.user.id});

    res.redirect("/");
}


async function postDeleteMessage(req,res) {
    await deleteMessage(req.params.id);
    res.redirect("/");
}

module.exports = {
    getHome,
    getNewMessageForm,
    postNewMessage,
    postDeleteMessage
}

