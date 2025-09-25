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


module.exports = { getList, getWrite, postWrite };