//get all tires from the database
"use server";

import { getPool } from "@/lib/db";



// Get all tires action
export const getTires = async () => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Tires ORDER BY brand, model');

    if (result.recordset && result.recordset.length > 0) {
      console.log(`Found ${result.recordset.length} tires`);
      return {
        success: true,
        message: "Tires fetched successfully!",
        data: result.recordset,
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
export const searchTiresBySize = async (size) => {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('size', size)
      .query('SELECT * FROM Tires WHERE size = @size ORDER BY brand, model');

    console.log("Size Search::", result.recordset.length, size);

    if (result.recordset && result.recordset.length > 0) {
      return {
        success: true,
        message: `Found ${result.recordset.length} tire(s) for size ${size}`,
        data: result.recordset,
      };
    } else {
      return {
        success: false,
        message: `No tires found for size: ${size}`,
        data: [],
      };
    }
  } catch (error) {
    console.log("SQL Server size search failed!", error);
    return {
      success: false,
      message: "Error searching tires by size",
      data: [],
    };
  }
};

// Search tires with general filters (size, brand, model, description)
export const searchTires = async (query) => {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('searchQuery', `%${query}%`)
      .query(`
        SELECT TOP 50 * FROM Tires 
        WHERE brand LIKE @searchQuery 
           OR model LIKE @searchQuery 
           OR size LIKE @searchQuery 
           OR description LIKE @searchQuery
        ORDER BY brand, model
      `);

    console.log("Search Tires::", result.recordset.length, query);

    if (result.recordset && result.recordset.length > 0) {
      return {
        success: true,
        message: "Tires fetched successfully!",
        data: result.recordset,
      };
    } else {
      return {
        success: false,
        message: "No tires found!",
        data: [],
      };
    }
  } catch (error) {
    console.log("SQL Server search failed!", error);
    return {
      success: false,
      message: "Error searching tires",
      data: [],
    };
  }
};


// Get tires by id action
export const getTireById = async (id) => {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id', id)
      .query('SELECT * FROM Tires WHERE id = @id');

    if (result.recordset && result.recordset.length > 0) {
      console.log(`Found tire with ID: ${id}`);
      return {
        success: true,
        message: "Tire fetched successfully!",
        data: result.recordset[0], // Return single tire object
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
export const getTiresByBrand = async (brand) => {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('brand', brand)
      .query('SELECT * FROM Tires WHERE brand = @brand ORDER BY model');

    if (result.recordset && result.recordset.length > 0) {
      return {
        success: true,
        message: `Found ${result.recordset.length} tires for ${brand}`,
        data: result.recordset,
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
export const getTiresByBrands = async (brands) => {
  try {
    if (!brands || brands.length === 0) {
      return await getTires(); // Return all tires if no brands specified
    }

    const pool = await getPool();
    
    // Create placeholders for the brands array
    const placeholders = brands.map((_, index) => `@brand${index}`).join(',');
    
    const request = pool.request();
    
    // Add each brand as a parameter
    brands.forEach((brand, index) => {
      request.input(`brand${index}`, brand);
    });
    
    const result = await request.query(`
      SELECT * FROM Tires 
      WHERE brand IN (${placeholders})
      ORDER BY brand, model
    `);

    if (result.recordset && result.recordset.length > 0) {
      return {
        success: true,
        message: `Found ${result.recordset.length} tires for selected brands`,
        data: result.recordset,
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
export const searchTiresAdvanced = async (size, brands) => {
  try {
    const pool = await getPool();
    let query = 'SELECT * FROM Tires WHERE 1=1';
    const request = pool.request();
    
    // Add size filter if provided
    if (size && size.trim()) {
      query += ' AND size LIKE @size';
      request.input('size', `%${size.trim()}%`);
    }
    
    // Add brand filter if provided
    if (brands && brands.length > 0) {
      const placeholders = brands.map((_, index) => `@brand${index}`).join(',');
      query += ` AND brand IN (${placeholders})`;
      
      brands.forEach((brand, index) => {
        request.input(`brand${index}`, brand);
      });
    }
    
    query += ' ORDER BY brand, model';
    
    const result = await request.query(query);

    console.log("Advanced Search::", result.recordset.length, { size, brands });

    if (result.recordset && result.recordset.length > 0) {
      return {
        success: true,
        message: `Found ${result.recordset.length} tire(s) matching criteria`,
        data: result.recordset,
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