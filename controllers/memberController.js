const { setMemberStatus, setAdminStatus} = require("../db/queries/userQuery");

const Club_Code = process.env.CLUB_PASSCODE;
const Admin_Code = process.env.ADMIN_PASSCODE;

function getJoinForm(req, res){
    res.render("join", {errors: null});
}

async function postJoin(req, res) {
    const {memberCode} = req.body;

    if(memberCode !== Club_Code){
        return res.status(400).render("join", {errors: "Incorrect passcode"});
    }

    await setMemberStatus(req.user.id);
    res.redirect("/");
}

function getAdminForm(req, res){
    res.render("admin", {errors: null});
}

async function postAdmin(req, res) {
    const {adminCode} = req.body;

    if(adminCode !== Admin_Code){
        return res.status(400).render("admin", {errors: "Incorrect passcode"})
    }
    
    await setAdminStatus(req.user.id);
    res.redirect("/");
}

module.exports = {
    getJoinForm,
    postJoin,
    getAdminForm,
    postAdmin
}
