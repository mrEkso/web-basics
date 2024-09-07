class welcomeController {
    async getWelcomePage(req, res) {
        res.render('index');
    };
}

module.exports = new welcomeController();