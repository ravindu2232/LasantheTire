"use server";

import clientPromise from "@/lib/mongodb";
import jwt from 'jsonwebtoken';

// Helper function to serialize MongoDB objects
const serializeTire = (tire) => ({
  _id: tire._id?.toString() || tire._id,
  sql_id: tire.sql_id,
  brand: tire.brand,
  model: tire.model,
  size: tire.size,
  condition: tire.condition,
  description: tire.description,
  image: tire.image,
  price: tire.price,
  stock: tire.stock,
  createdAt: tire.createdAt instanceof Date ? tire.createdAt.toISOString() : tire.createdAt,
  updatedAt: tire.updatedAt instanceof Date ? tire.updatedAt.toISOString() : tire.updatedAt,
  __v: tire.__v
});

// Helper function to verify token and get user
const verifyToken = async (token) => {
  try {
    if (!token) {
      throw new Error('No token provided');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const client = await clientPromise;
    const db = client.db("TireShop");
    const usersCollection = db.collection("users");
    
    const user = await usersCollection.findOne({ id: decoded.userId });
    
    if (!user) {
      throw new Error('User not found');
    }
    
    return { success: true, user };
  } catch (error) {
    console.error('Token verification failed:', error);
    return { success: false, error: error.message };
  }
};

// Get all tires action
export const getTires = async (token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: [],
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const rawTires = await tiresCollection
      .find({})
      .sort({ brand: 1, model: 1 })
      .toArray();

    if (rawTires && rawTires.length > 0) {
      const serializedTires = rawTires.map(serializeTire);
      console.log(`Found ${serializedTires.length} tires`);
      return {
        success: true,
        message: "Tires fetched successfully!",
        data: serializedTires,
      };
    } else {
      return {
        success: false,
        message: "No tires found!",
        data: [],
      };
    }
  } catch (error) {
    console.log("Error fetching tires:", error);
    return {
      success: false,
      message: "Error fetching tires",
      data: [],
    };
  }
};

// Search tires by size (exact match)
export const searchTiresBySize = async (size, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: [],
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const rawTires = await tiresCollection
      .find({ size: size })
      .sort({ brand: 1, model: 1 })
      .toArray();

    console.log("Size Search::", rawTires.length, size);

    if (rawTires && rawTires.length > 0) {
      const serializedTires = rawTires.map(serializeTire);
      return {
        success: true,
        message: `Found ${serializedTires.length} tire(s) for size ${size}`,
        data: serializedTires,
      };
    } else {
      return {
        success: false,
        message: `No tires found for size: ${size}`,
        data: [],
      };
    }
  } catch (error) {
    console.log("MongoDB size search failed!", error);
    return {
      success: false,
      message: "Error searching tires by size",
      data: [],
    };
  }
};

// Search tires with general filters (size, brand, model, description)
export const searchTires = async (query, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: [],
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    // Create regex for case-insensitive search
    const searchRegex = new RegExp(query, 'i');

    const rawTires = await tiresCollection
      .find({
        $or: [
          { brand: { $regex: searchRegex } },
          { model: { $regex: searchRegex } },
          { size: { $regex: searchRegex } },
          { description: { $regex: searchRegex } }
        ]
      })
      .limit(50)
      .sort({ brand: 1, model: 1 })
      .toArray();

    console.log("Search Tires::", rawTires.length, query);

    if (rawTires && rawTires.length > 0) {
      const serializedTires = rawTires.map(serializeTire);
      return {
        success: true,
        message: "Tires fetched successfully!",
        data: serializedTires,
      };
    } else {
      return {
        success: false,
        message: "No tires found!",
        data: [],
      };
    }
  } catch (error) {
    console.log("MongoDB search failed!", error);
    return {
      success: false,
      message: "Error searching tires",
      data: [],
    };
  }
};

// Get tires by id action
export const getTireById = async (id, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: null,
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const rawTire = await tiresCollection.findOne({ _id: id });

    if (rawTire) {
      console.log(`Found tire with ID: ${id}`);
      return {
        success: true,
        message: "Tire fetched successfully!",
        data: serializeTire(rawTire),
      };
    } else {
      return {
        success: false,
        message: `No tire found with ID: ${id}`,
        data: null,
      };
    }
  } catch (error) {
    console.log("Error fetching tire by ID:", error);
    return {
      success: false,
      message: "Error fetching tire",
      data: null,
    };
  }
};

// Get tires by brand action
export const getTiresByBrand = async (brand, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: [],
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const rawTires = await tiresCollection
      .find({ brand: brand })
      .sort({ model: 1 })
      .toArray();

    if (rawTires && rawTires.length > 0) {
      const serializedTires = rawTires.map(serializeTire);
      return {
        success: true,
        message: `Found ${serializedTires.length} tires for ${brand}`,
        data: serializedTires,
      };
    } else {
      return {
        success: false,
        message: `No tires found for brand: ${brand}`,
        data: [],
      };
    }
  } catch (error) {
    console.log("Error fetching tires by brand:", error);
    return {
      success: false,
      message: "Error fetching tires by brand",
      data: [],
    };
  }
};

// Get tires by multiple brands
export const getTiresByBrands = async (brands, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: [],
      };
    }

    if (!brands || brands.length === 0) {
      return await getTires(token); // Return all tires if no brands specified
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const rawTires = await tiresCollection
      .find({ brand: { $in: brands } })
      .sort({ brand: 1, model: 1 })
      .toArray();

    if (rawTires && rawTires.length > 0) {
      const serializedTires = rawTires.map(serializeTire);
      return {
        success: true,
        message: `Found ${serializedTires.length} tires for selected brands`,
        data: serializedTires,
      };
    } else {
      return {
        success: false,
        message: "No tires found for selected brands",
        data: [],
      };
    }
  } catch (error) {
    console.log("Error fetching tires by brands:", error);
    return {
      success: false,
      message: "Error fetching tires by brands",
      data: [],
    };
  }
};

// Advanced search with size and brands
export const searchTiresAdvanced = async (size, brands, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: [],
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    let filter = {};
    
    // Add size filter if provided
    if (size && size.trim()) {
      filter.size = { $regex: new RegExp(size.trim(), 'i') };
    }
    
    // Add brand filter if provided
    if (brands && brands.length > 0) {
      filter.brand = { $in: brands };
    }

    const rawTires = await tiresCollection
      .find(filter)
      .sort({ brand: 1, model: 1 })
      .toArray();

    console.log("Advanced Search::", rawTires.length, { size, brands });

    if (rawTires && rawTires.length > 0) {
      const serializedTires = rawTires.map(serializeTire);
      return {
        success: true,
        message: `Found ${serializedTires.length} tire(s) matching criteria`,
        data: serializedTires,
      };
    } else {
      return {
        success: false,
        message: "No tires found matching criteria",
        data: [],
      };
    }
  } catch (error) {
    console.log("Advanced search failed!", error);
    return {
      success: false,
      message: "Error in advanced search",
      data: [],
    };
  }
};

// Create a new tire
export const createTire = async (tireData, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: null,
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const result = await tiresCollection.insertOne({
      ...tireData,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    if (result.insertedId) {
      const newTire = {
        _id: result.insertedId.toString(),
        ...tireData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      return {
        success: true,
        message: "Tire created successfully!",
        data: newTire,
      };
    } else {
      return {
        success: false,
        message: "Failed to create tire",
        data: null,
      };
    }
  } catch (error) {
    console.log("Error creating tire:", error);
    return {
      success: false,
      message: "Error creating tire",
      data: null,
    };
  }
};

// Update a tire
export const updateTire = async (id, updateData, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: null,
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const result = await tiresCollection.updateOne(
      { _id: id },
      { 
        $set: {
          ...updateData,
          updatedAt: new Date()
        }
      }
    );

    if (result.modifiedCount > 0) {
      const updatedTire = {
        _id: id.toString(),
        ...updateData,
        updatedAt: new Date().toISOString()
      };
      return {
        success: true,
        message: "Tire updated successfully!",
        data: updatedTire,
      };
    } else {
      return {
        success: false,
        message: "No tire was updated",
        data: null,
      };
    }
  } catch (error) {
    console.log("Error updating tire:", error);
    return {
      success: false,
      message: "Error updating tire",
      data: null,
    };
  }
};

// Delete a tire
export const deleteTire = async (id, token) => {
  try {
    // Verify token first
    const authResult = await verifyToken(token);
    if (!authResult.success) {
      return {
        success: false,
        message: `Authentication failed: ${authResult.error}`,
        data: null,
      };
    }

    const client = await clientPromise;
    const db = client.db("TireShop");
    const tiresCollection = db.collection("tires");

    const result = await tiresCollection.deleteOne({ _id: id });

    if (result.deletedCount > 0) {
      return {
        success: true,
        message: "Tire deleted successfully!",
        data: { _id: id.toString() },
      };
    } else {
      return {
        success: false,
        message: "No tire was deleted",
        data: null,
      };
    }
  } catch (error) {
    console.log("Error deleting tire:", error);
    return {
      success: false,
      message: "Error deleting tire",
      data: null,
    };
  }
};