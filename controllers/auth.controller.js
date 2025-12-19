import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';


export const register = async (req, res, next) => {
try {
const { name, email, password } = req.body;


const exists = await User.findOne({ email });
if (exists) return res.status(400).json({ message: 'Email already exists' });


const hashed = await bcrypt.hash(password, 10);
await User.create({ name, email, password: hashed });


res.status(201).json({ message: 'User registered successfully' });
} catch (err) {
next(err);
}
};


export const login = async (req, res, next) => {
try {
const { email, password } = req.body;


const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(400).json({ message: 'Invalid credentials' });


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });


res.json({ token });
} catch (err) {
next(err);
}
};