import { Guard } from '@domaincrafters/std';


export class Customer {
    private readonly _salutation: string;
    private readonly _firstName: string;
    private readonly _lastName: string;
    private readonly _email: string;

    private constructor(
        salutation: string,
        firstName: string,
        lastName: string,
        email: string
    ) {
        this._salutation = salutation;
        this._firstName = firstName;
        this._lastName = lastName;
        this._email = email;
    }

    static create(
        salutation: string,
        firstName: string,
        lastName: string,
        email: string
    ): Customer {
        const customer = new Customer(salutation, firstName, lastName, email);
        customer.validateState();

        return customer;
    }

    validateState(): void {
        Guard.check(this._salutation.length > 0, 'Salutation must not be empty');
        Guard.check(this._firstName.length > 0, 'First name must not be empty');
        Guard.check(this._lastName.length > 0, 'Last name must not be empty');
        Guard.check(this._email.length > 0, 'Email must not be empty');
    }

    get salutation(): string {
        return this._salutation;
    }

    get firstName(): string {
        return this._firstName;
    }

    get lastName(): string {
        return this._lastName;
    }

    get email(): string {
        return this._email;
    }
}