import {validateEmail, validatePassword} from './../helpers/validations';

describe('Email Validation:', () => {
    test('test@example.com is a valid email', () => {
        expect(validateEmail('test@example.com')).toEqual({isValid: true});
    });

    test('Empty email should be invalid', () => {
        expect(validateEmail('')).toEqual({isValid: false, errorMessage: 'Email must be a non-empty string'});
    });

    test('Non-string email should be invalid', () => {
        expect(validateEmail(123 as any)).toEqual({isValid: false, errorMessage: 'Email must be a non-empty string'});
    });

    test('Email with invalid format should be invalid', () => {
        expect(validateEmail('test@com')).toEqual({isValid: false, errorMessage: 'Email format is invalid'});
    });

    test('Email with whitespace should be invalid', () => {
        expect(validateEmail('test @example.com')).toEqual({
            isValid: false,
            errorMessage: 'Email format is invalid'
        });
    });

    test('Email with invalid domain should be invalid', () => {
        expect(validateEmail('test@example.c')).toEqual({isValid: false, errorMessage: 'Email domain is invalid'});
    });

    test('Email with invalid characters should be invalid', () => {
        expect(validateEmail('test@ex^ample.com')).toEqual({
            isValid: false,
            errorMessage: 'Email contains invalid characters'
        });
    });

    test('Email local part longer than 64 characters should be invalid', () => {
        const longLocalPart = 'a'.repeat(65) + '@example.com';
        expect(validateEmail(longLocalPart)).toEqual({
            isValid: false,
            errorMessage: 'Email length exceeds allowable limits'
        });
    });

    test('Email domain part longer than 255 characters should be invalid', () => {
        const longDomainPart = 'test@' + 'a'.repeat(256) + '.com';
        expect(validateEmail(longDomainPart)).toEqual({
            isValid: false,
            errorMessage: 'Email length exceeds allowable limits'
        });
    });

    test('Email with maximum allowable lengths should be valid', () => {
        const maxLocalPart = 'a'.repeat(64) + '@example.com';
        const maxDomainPart = 'test@' + 'a'.repeat(251) + '.com';
        expect(validateEmail(maxLocalPart)).toEqual({isValid: true});
        expect(validateEmail(maxDomainPart)).toEqual({isValid: true});
    });
});

describe('Password Validation:', () => {
    test('Valid password should pass', () => {
        expect(validatePassword('Valid123!')).toEqual({isValid: true});
    });

    test('Empty password should be invalid', () => {
        expect(validatePassword('')).toEqual({isValid: false, errorMessage: 'Password must be a non-empty string'});
    });

    test('Non-string password should be invalid', () => {
        expect(validatePassword(12345678 as any)).toEqual({
            isValid: false,
            errorMessage: 'Password must be a non-empty string'
        });
    });

    test('Password less than 8 characters should be invalid', () => {
        expect(validatePassword('Short1!')).toEqual({
            isValid: false,
            errorMessage: 'Password must be at least 8 characters long'
        });
    });

    test('Password exactly 8 characters but missing required characters should be invalid', () => {
        expect(validatePassword('Passwor1')).toEqual({
            isValid: false,
            errorMessage: 'Password must contain at least one special character'
        });
    });

    test('Password more than 32 characters should be invalid', () => {
        const longPassword = 'A1!'.repeat(11) + 'A';
        expect(validatePassword(longPassword)).toEqual({
            isValid: false,
            errorMessage: 'Password must be no more than 32 characters long'
        });
    });

    test('Password exactly 32 characters with required characters should be valid', () => {
        const maxPassword = 'A1!' + 'a'.repeat(29);
        expect(validatePassword(maxPassword)).toEqual({isValid: true});
    });

    test('Password without uppercase letter should be invalid', () => {
        expect(validatePassword('password123!')).toEqual({
            isValid: false,
            errorMessage: 'Password must contain at least one uppercase letter'
        });
    });

    test('Password without lowercase letter should be invalid', () => {
        expect(validatePassword('PASSWORD123!')).toEqual({
            isValid: false,
            errorMessage: 'Password must contain at least one lowercase letter'
        });
    });

    test('Password without number should be invalid', () => {
        expect(validatePassword('Password!')).toEqual({
            isValid: false,
            errorMessage: 'Password must contain at least one number'
        });
    });

    test('Password without special character should be invalid', () => {
        expect(validatePassword('Password123')).toEqual({
            isValid: false,
            errorMessage: 'Password must contain at least one special character'
        });
    });
});
