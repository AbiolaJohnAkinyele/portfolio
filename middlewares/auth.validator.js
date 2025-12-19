import { body } from 'joi';


export const registerValidator = [
body('name').notEmpty(),
body('email').isEmail(),
body('password').isLength({ min: 6 })
];