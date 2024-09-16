const Detail = require("@models/Detail");
const {handleError} = require("@errors/errorHandler");
const {messages} = require("@messages");

class DetailController {
    async getListPage(req, res) {
        try {
            res.render('details', {
                details: await Detail.find()
            });
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async show(req, res) {
        try {
            const detail = await Detail.findById(req.params.id);
            if (!detail) return res.status(404).json({message: messages.error.notFound});
            res.status(200).json(detail);
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async getCreatePage(req, res) {
        res.render('details/create');
    };

    async store(req, res) {
        try {
            Detail.create(req.body);
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
        res.redirect('/details');
    };

    async getEditPage(req, res) {
        try {
            res.render('details/edit', {
                detail: await Detail.findById(req.params.id)
            });
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    };

    async update(req, res) {
        try {
            const detail = await Detail.findById(req.params.id);
            const updatedDetail = await Detail.updateOne(detail, req.body, {new: true});
            if (!updatedDetail) res.redirect('/details');
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
        res.redirect('/details');
    };

    async destroy(req, res) {
        try {
            const detail = await Detail.findById(req.params.id);
            const result = await detail.deleteOne();
            if (!result) return res.status(404).json({message: messages.error.notFound});
            res.redirect('/details');
        } catch (error) {
            handleError(res, error, messages.error.server, 500);
        }
    }
}

module.exports = new DetailController();