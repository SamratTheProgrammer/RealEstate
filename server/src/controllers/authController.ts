import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { User } from '../models/User';
import { Agent } from '../models/Agent';
import { Admin } from '../models/Admin';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (id: string, role: string) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET as string, {
    expiresIn: '30d',
  });
};

// @desc    Register a new client
// @route   POST /api/auth/client/register
export const registerClient = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    if (user) {
      res.status(201).json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: 'client',
        token: generateToken(user.id, 'client'),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate a client
// @route   POST /api/auth/client/login
export const loginClient = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password as string))) {
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        photoUrl: user.photoUrl,
        role: 'client',
        token: generateToken(user.id, 'client'),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register a new agent
// @route   POST /api/auth/agent/register
export const registerAgent = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const agentExists = await Agent.findOne({ email });
    if (agentExists) {
      return res.status(400).json({ message: 'Agent already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const agent = await Agent.create({
      name,
      email,
      password: hashedPassword,
    });

    if (agent) {
      res.status(201).json({
        _id: agent.id,
        name: agent.name,
        email: agent.email,
        role: 'agent',
        status: agent.status,
        token: generateToken(agent.id, 'agent'),
      });
    } else {
      res.status(400).json({ message: 'Invalid agent data' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate an agent
// @route   POST /api/auth/agent/login
export const loginAgent = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const agent = await Agent.findOne({ email });

    if (agent && (await bcrypt.compare(password, agent.password as string))) {
      res.json({
        _id: agent.id,
        name: agent.name,
        email: agent.email,
        avatar: agent.avatar,
        status: agent.status,
        role: 'agent',
        token: generateToken(agent.id, 'agent'),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate an admin
// @route   POST /api/auth/admin/login
export const loginAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (admin && (await bcrypt.compare(password, admin.password as string))) {
      res.json({
        _id: admin.id,
        name: admin.name,
        email: admin.email,
        role: 'admin',
        token: generateToken(admin.id, 'admin'),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate with Google
// @route   POST /api/auth/google
export const googleAuth = async (req: Request, res: Response) => {
  try {
    const { accessToken, role } = req.body;
    
    if (!accessToken) {
       return res.status(400).json({ message: 'Access token is required' });
    }
    
    const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    
    if (!response.ok) {
      return res.status(400).json({ message: 'Invalid Google token' });
    }
    
    const payload = await response.json();
    const { email, name, picture } = payload;
    
    if (!email) {
      return res.status(400).json({ message: 'Email not provided by Google' });
    }

    if (role === 'agent') {
      let agent = await Agent.findOne({ email });
      if (!agent) {
        agent = await Agent.create({
          name: name || 'Google User',
          email,
          avatar: picture || '',
        });
      }
      res.json({
        _id: agent.id,
        name: agent.name,
        email: agent.email,
        avatar: agent.avatar,
        status: agent.status,
        role: 'agent',
        token: generateToken(agent.id, 'agent'),
      });
    } else {
      // Default to client
      let user = await User.findOne({ email });
      if (!user) {
        user = await User.create({
          name: name || 'Google User',
          email,
          photoUrl: picture || '',
        });
      }
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        photoUrl: user.photoUrl,
        role: 'client',
        token: generateToken(user.id, 'client'),
      });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Google Auth failed' });
  }
};
