const cds = require("@sap/cds");
const cors = require("cors");
const cov2ap = require("@cap-js-community/odata-v2-adapter");

cds.on("bootstrap", (app) => {
    app.use(cors());
    app.use(cov2ap());
    app.get("/alive", (_, res) => {
        // res.status(200).send(cds.requires.ENV.SERVER_ON);
        // res.status(200).send(process.env.SERVER_ON);
    });
});


module.exports = cds.server;