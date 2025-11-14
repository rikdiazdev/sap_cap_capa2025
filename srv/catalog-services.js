const { type } = require("@sap/cds");
const cds = require("@sap/cds");
// const { from } = require("@sap/cds/lib/i18n/locale");
const { Products } = cds.entities("CatalogService");

module.exports = cds.service.impl(function () {
  const { Products, Customers } = this.entities;
  // const { Products } = this.entities;

  this.on('CREATE', Products, async (req) => {
    const data = req.data;

    // Validación opcional
    if (!data.ProductName || !data.UnitPrice) {
      return req.error(400, 'ProductName y UnitPrice son obligatorios');
    }

    // Generar UUID si no se proporciona
    if (!data.ProductID) {
      const uuid = cds.utils.uuid();
      data.ProductID = uuid;
    }

    // Insertar el nuevo producto
    await INSERT.into(Products).entries(data);

    // Retornar el producto creado
    return SELECT.one.from(Products).where({ ProductID: data.ProductID });
  });

  this.on('CREATE', Customers, async (req) => {
    const data = req.data;

    // Validación opcional
    if (!data.CompanyName || !data.City) {
      return req.error(400, 'CompanyName y City son obligatorios');
    }

    // Generar UUID si no se proporciona
    if (!data.CustomerID) {
      const uuid = cds.utils.uuid();
      data.CustomerID = uuid;
    }

    // Insertar el nuevo customer
    await INSERT.into(Customers).entries(data);

    // Retornar el customer creado
    return SELECT.one.from(Customers).where({ CustomerID: data.CustomerID });
  });
});
