import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"; 
import db from "../config/db.js";
//Post User
export const createUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "Name, email and phone number are required"
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: "Please provide a valid email address"
      });
    }

    if (!/^\d{11}$/.test(String(phone))) {
      return res.status(400).json({
        message: "Please provide a valid phone number"
      });
    }
     if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const [result] = await db.execute(
      "INSERT INTO users (name, email, phone,password) VALUES (?, ?, ?,? )",
      [name, email, String(phone),hashedPassword]
    );

    res.status(201).json({
      message: "New user created successfully",
      user: {
        id: result.insertId,
        name,
        email,
        phone: String(phone)
      }
    });

  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "This email address already exists"
      });
    }

    console.error(error.message);

    res.status(500).json({
      message: "Failed to create user"
    });
  }
};
//Get One User
export const getUser = async (req, res) => {
   try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Please provide a valid user ID"
      });
    }
if (
  id !== Number(req.user.id) &&
  req.user.role !== "admin"
) {
  return res.status(403).json({
    message: "You are not allowed to access this user"
  });
}

    const [users] = await db.execute(
      "SELECT id, name, email, phone FROM users WHERE id = ?",
      [id]
    ); 

    if (users.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json(users[0]);

  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      message: "Failed to fetch user"
    });
  }  
}; 
//Get All Users
export const getAllUsers = async (req, res) => {
  try {
    const [users] = await db.execute(
      "SELECT id, name, email, phone FROM users ORDER BY id"
    );

    res.json(users);

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      message: "Failed to fetch users"
    });
  }
};
//Update User
export const updateUser = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, email, phone } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Please provide a valid user ID"
      });
    }
  if (
  id !== Number(req.user.id) &&
  req.user.role !== "admin"
) {
  return res.status(403).json({
    message: "You are not allowed to update this user"
  });
}

    if (!name || !email || !phone) {
      return res.status(400).json({
        message: "Name, email and phone number are required"
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        message: "Please provide a valid email address"
      });
    }

    if (!/^\d{11}$/.test(String(phone))) {
      return res.status(400).json({
        message: "Please provide a valid phone number"
      });
    }

    const [result] = await db.execute(
      "UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?",
      [name, email, String(phone), id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "User updated successfully"
    });

  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "This email address already exists"
      });
    }

    console.error(error.message);
    res.status(500).json({
      message: "Failed to update user"
    });
  }
};
//Delete User
export const deleteUser = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        message: "Please provide a valid user ID"
      });
    }
   if (
  id !== Number(req.user.id) &&
  req.user.role !== "admin"
) {
  return res.status(403).json({
    message: "You are not allowed to delete this user"
  });
}

    const [result] = await db.execute(
      "DELETE FROM users WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      message: "Failed to delete user"
    });
  }
};
//login User
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
//check if email and password is provided
 if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }
//find user by email
const [users] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const user = users[0];

    // Check password against stored hash
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }
// Generate JWT token
const token = jwt.sign( 
  {
    id: user.id,
    email: user.email,
    role: user.role
  },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

    // Successful login
    res.status(200).json({
      message: "Login successful",
      token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone
      }
    });

  } catch (error) {
    console.error(error.message);

    res.status(500).json({
      message: "Login failed"
    });
  }
};




  


