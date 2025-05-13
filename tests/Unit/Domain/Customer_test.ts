import { Customer } from 'Howestprime.Ticketing/Domain/mod.ts';
import { assertEquals } from '@std/assert';

Deno.test("Creating a customer with valid data", () => {
    const salutation = "Mr.";
    const firstName = "John";
    const lastName = "Doe";
    const email = "John.Doe@howest.be";

    const customer = Customer.create(salutation, firstName, lastName, email);

    assertEquals(customer.salutation, salutation);
    assertEquals(customer.firstName, firstName);
    assertEquals(customer.lastName, lastName);
    assertEquals(customer.email, email);
});