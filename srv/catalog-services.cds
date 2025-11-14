using com.rikdiaz as rikdiaz from '../db/schema';

define service CatalogService {

    entity Products as projection on rikdiaz.Product;
    entity Categories as projection on rikdiaz.Category;
    
    entity Customers as projection on rikdiaz.Customer;

}
