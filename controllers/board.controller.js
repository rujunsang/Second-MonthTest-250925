const boards = require(`../data/board.data.js`);

const getList = (req, res) => {
    res.render(`boards/list.html`, { boards });
};

module.exports = { getList };