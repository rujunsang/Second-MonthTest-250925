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

module.exports = { getList, getWrite, postWrite, getView };