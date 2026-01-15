export const validateEmail = (email: string): {isValid: boolean; errorMessage?: string} => {
    // Check if the email is a non-empty string
    if (!email || typeof email !== 'string') {
        return {isValid: false, errorMessage: 'Email must be a non-empty string'};
    }

    // Basic regex pattern for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return {isValid: false, errorMessage: 'Email format is invalid'};
    }

    // Check for valid domain name using a more advanced regex pattern
    const domainRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!domainRegex.test(email)) {
        return {isValid: false, errorMessage: 'Email domain is invalid'};
    }

    // Ensure the email contains only allowed characters
    const allowedCharRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*$/;

    if (!allowedCharRegex.test(email)) {
        return {isValid: false, errorMessage: 'Email contains invalid characters'};
    }

    // Ensure the email length is within typical bounds (1-64 for local part, 1-255 for domain part)
    const [localPart, domainPart] = email.split('@');

    if (localPart.length > 64 || domainPart.length > 255) {
        return {isValid: false, errorMessage: 'Email length exceeds allowable limits'};
    }

    // If all checks pass
    return {isValid: true};
};

export const validatePassword = (password: string): {isValid: boolean; errorMessage?: string} => {
    // Check if the password is a non-empty string
    if (!password || typeof password !== 'string') {
        return {isValid: false, errorMessage: 'Password must be a non-empty string'};
    }

    // Check password length
    if (password.length < 8) {
        return {isValid: false, errorMessage: 'Password must be at least 8 characters long'};
    }

    if (password.length > 32) {
        return {isValid: false, errorMessage: 'Password must be no more than 32 characters long'};
    }

    // Check for uppercase letter
    if (!/[A-Z]/.test(password)) {
        return {isValid: false, errorMessage: 'Password must contain at least one uppercase letter'};
    }

    // Check for lowercase letter
    if (!/[a-z]/.test(password)) {
        return {isValid: false, errorMessage: 'Password must contain at least one lowercase letter'};
    }

    // Check for number
    if (!/[0-9]/.test(password)) {
        return {isValid: false, errorMessage: 'Password must contain at least one number'};
    }

    // Check for special character
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        return {isValid: false, errorMessage: 'Password must contain at least one special character'};
    }

    // If all checks pass
    return {isValid: true};
};

export const positiveNumberValidation = (value: string): {isValid: boolean; errorMessage?: string} => {
    const number = Number(value);
    // Check if the value is a positive number
    if (!number || isNaN(number) || number <= 0) {
        return {isValid: false, errorMessage: `Value must be a positive number`};
    }

    // If checks pass
    return {isValid: true};
};

export const passGradeValidation = (value: string): {isValid: boolean; errorMessage?: string} => {
    const number = Number(value);
    // Check if the value is within 0-100
    if (!number || isNaN(number) || number <= 0 || number > 100) {
        return {isValid: false, errorMessage: `Value must be within range 0-100 (excluding 0)`};
    }

    // If checks pass
    return {isValid: true};
};

export const videoUrlValidation = (value: string): {isValid: boolean; errorMessage?: string} => {
    const urlPattern = /^(https?:\/\/)?(www\.)?([\w\-\/\.]+)\.([a-z]{2,6})(\/[\w\-\.]*)*\.(mp4|avi|mov|mkv)$/i;

    // Check if the value is a valid video URL with common video file extensions
    if (!value || !urlPattern.test(value)) {
        return {isValid: false, errorMessage: `Please enter a valid video URL (mp4, avi, mov, mkv)`};
    }

    // If the URL passes the regex test
    return {isValid: true};
};

export const thumbnailUrlValidation = (value: string): {isValid: boolean; errorMessage?: string} => {
    const urlPattern = /^(https?:\/\/)?(www\.)?([\w\-\/\.]+)\.([a-z]{2,6})(\/[\w\-\.]*)*\.(jpg|jpeg|png|gif)$/i;

    // Check if the value is a valid URL for an image (jpg, jpeg, png, gif)
    if (!value || !urlPattern.test(value)) {
        return {isValid: false, errorMessage: `Please enter a valid thumbnail URL (jpg, jpeg, png, gif)`};
    }

    // If the URL passes the regex test
    return {isValid: true};
};

