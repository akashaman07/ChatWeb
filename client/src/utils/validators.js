import { isValidUsername } from '6pp';

export const usernameValidator = (username) => {
    if (isValidUsername(username)) {
        return { isValid: true };
    } else {
        return { isValid: false, errorMessage: "Username is Invalid" };
    }
};
