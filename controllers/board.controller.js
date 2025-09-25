const boards = require(`../data/board.data.js`);
const errorMessage = (res, message = "글을 찾을 수 없음") => {
    res.status(404).send(message);
};

const getList = (req, res) => { res.render(`boards/list.html`, { boards }); };

const getWrite = (req, res) => { res.render(`boards/write.html`); };

const postWrite = ({ body }, res) => {
    const { user_id, title, content } = body;
    const now = new Date().toISOString().slice(0, 10);

    boards.push({
        ...body,
        id: boards.length + 1,
        user_id,
        writer: "junsang",
        title,
        content,
        created_at: now
    });

    res.redirect(`/boards`);
};

const getView = ({ params }, res) => {
    const { id } = params;
    const board = boards.find((board) => board.id == id);

    if (!board) return errorMessage(res);

    board.hit += 1;
    res.render(`boards/view.html`, { board });
};

const getEdit = ({ params }, res) => {
    const { id } = params;
    const board = boards.find((board) => board.id == id);

    if (!board) return errorMessage(res);

    res.render(`boards/edit.html`, { board });
};
const postEdit = ({ params, body }, res) => {
    const { id } = params;
    const { title, content } = body;
    const board = boards.find((board) => board.id == id);

    if (!board) return errorMessage(res);

    board.title = title;
    board.content = content;
    board.updated_at = new Date().toISOString().slice(0, 10);

    res.redirect('/boards/view/' + id);
};

const postDelete = ({ params }, res) => {
    const { id } = params;
    const index = boards.findIndex(board => board.id == id);
    if (index === -1) return errorMessage(res);

    boards.splice(index, 1);
    res.redirect(`/boards`);
};

module.exports = { getList, getWrite, postWrite, getView, getEdit, postEdit, postDelete };