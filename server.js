/*
1. server.js > express, nunjucks, server open, index.html 연결
*/
const express = require(`express`);
const app = express();
const nunjucks = require(`nunjucks`);

app.set(`port`, 8080);
app.set(`view engine`, `html`);

nunjucks.configure(`views`, { autoescape: true, express: app });

app.get(`/`, (req, res) => { res.sendFile(process.cwd() + `/views/boards/index.html`); });

app.listen(app.get(`port`), () => { console.log(`Server running at http://localhost:${app.get(`port`)}`); });