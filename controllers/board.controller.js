const boards = require(`../data/board.data.js`);

const getList = (req, res) => { res.render(`boards/list.html`, { boards }); };

const getWrite = (req, res) => { res.render(`boards/write.html`); };

const postWrite = (req, res) => {
    const { user_id, title, content } = req.body;
    const now = new Date().toISOString().slice(0, 10);

    boards.push({
        id: boards.length + 1,
        user_id,
        writer: "junsang",
        title,
        content,
        hit: 0,
        created_at: now,
        updated_at: now,
    });

    res.redirect(`/boards`);
};

const getView = (req, res) => {
    const { id } = req.params;
    const board = boards.find((board) => board.id == id);

    if (!board) return res.status(404).send("게시글을 찾을 수 없습니다.");

    board.hit += 1;
    res.render(`boards/view.html`, { board });
};

const getEdit = (req, res) => {
    const { id } = req.params;
    const board = boards.find((board) => board.id == id);

    if (!board) return res.status(404).send("수정할 게시글이 없습니다.");

    res.render(`boards/edit.html`, { board });
};
const postEdit = (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    const board = boards.find((board) => board.id == id);

    if (!board) return res.status(404).send("수정할 게시글이 없습니다.");

    board.title = title;
    board.content = content;
    board.updated_at = new Date().toISOString().slice(0, 10);

    res.redirect('/boards/view/' + id);
};

const postDelete = (req, res) => {
    const { id } = req.params;
    const index = boards.findIndex(board => board.id == id);
    if (index === -1) return res.status(404).send("삭제할 게시글이 없습니다");

    boards.splice(index, 1);
    res.redirect(`/boards`);
};

module.exports = { getList, getWrite, postWrite, getView, getEdit, postEdit, postDelete };