async function homeGet(req, res) {
    res.render("index", {title: "Members Only"});
}


module.exports ={
    homeGet
}