namespace com.rikdiaz;

// type Name : String(50);

entity Product {
    key ProductID       : UUID;
        ProductName     : String(40);
        SupplierID      : Integer;
        QuantityPerUnit : String(50);
        UnitPrice       : Decimal(19, 4);
        UnitsInStock    : Integer;
        UnitsOnOrder    : Integer;
        ReorderLevel    : Integer;
        Discontinued    : Boolean;

        Category        : Association to Category;
}

entity Category {
    key CategoryID   : UUID;
        CategoryName : String(50);
        Description  : String(100);
        Products     : Association to many Product
                           on Products.Category = $self;
}

entity Customer {
    key CustomerID   : UUID;
        CompanyName  : String(40);
        ContactName  : String(30);
        ContactTitle : String(30);
        Address      : String(60);
        City         : String(15);
        Region       : String(15);
        PostalCode   : String(10);
        Country      : String(15);
        Phone        : String(24);
        Fax          : String(24);

}
