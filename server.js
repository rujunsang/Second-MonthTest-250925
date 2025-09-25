/*
1. server.js > express, nunjucks, server open, index.html 연결
2. views/boards *.html route 설정
*/
const express = require(`express`);
const app = express();
const nunjucks = require(`nunjucks`);
const path = require(`path`);
const boardRouter = require(`./routes/board.route.js`);

app.set(`port`, 8080);
app.set(`view engine`, `html`);
app.set(`views`, path.join(__dirname, `views`));

nunjucks.configure(`views`, { autoescape: true, express: app });

app.use(express.urlencoded({ extended: false }));

app.get(`/`, (req, res) => { res.sendFile(path.join(__dirname, `views`, `boards`, `index.html`));});


app.use(`/boards`, boardRouter);

app.listen(app.get(`port`), () => { console.log(`Server running at http://localhost:${app.get(`port`)}`); });