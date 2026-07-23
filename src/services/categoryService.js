const API_BASE_URL = '/api';

const handleApiError = async (response) => {
  let errorMessage = `HTTP error! status: ${response.status}`;
  try {
    const errData = await response.json();
    if (errData.message) {
      errorMessage = errData.message;
    }
    if (errData.errors) {
      if (typeof errData.errors === 'string') {
        errorMessage = errData.errors;
      } else if (errData.errors.name) {
        errorMessage = errData.errors.name;
      } else {
        errorMessage = JSON.stringify(errData.errors);
      }
    }
  } catch (e) {
    try {
      const text = await response.text();
      if (text) errorMessage = text;
    } catch (textErr) { }
  }
  throw new Error(errorMessage);
};

const processResponse = async (response) => {
  if (!response.ok) {
    await handleApiError(response);
  }
  
  // No Content responses might not have JSON body
  if (response.status === 204) {
      return null;
  }

  const json = await response.json();
  if (json && typeof json.success !== 'undefined') {
    if (!json.success) {
      throw new Error(json.message || 'Operation failed');
    }
    return json.data;
  }
  return json;
};

export const CategoryService = {
  /**
   * Calls the Spring Boot GET endpoint to fetch all categories.
   * Endpoint: GET /api/categories
   * @returns {Promise<Array>} Array of categories
   */
  getAllCategories: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      return await processResponse(response);
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot GET endpoint to fetch a single category by ID.
   * Endpoint: GET /api/categories/{id}
   */
  getCategoryById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/${id}`);
      return await processResponse(response);
    } catch (error) {
      console.error(`Error fetching category ${id}:`, error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot GET endpoint to fetch a single category by name.
   * Endpoint: GET /api/categories/name/{name}
   */
  getCategoryByName: async (name) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/name/${encodeURIComponent(name)}`);
      return await processResponse(response);
    } catch (error) {
      console.error(`Error fetching category by name ${name}:`, error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot GET endpoint to search categories by name.
   * Endpoint: GET /api/categories/search?name={name}&page={page}&size={size}
   */
  searchCategoriesByName: async (name, page = 0, size = 10) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/search?name=${encodeURIComponent(name)}&page=${page}&size=${size}`);
      return await processResponse(response);
    } catch (error) {
      console.error(`Error searching categories by name ${name}:`, error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot GET endpoint to fetch paginated categories.
   * Endpoint: GET /api/categories/paginated?page={page}&size={size}
   */
  getAllPaginatedCategories: async (page = 0, size = 10) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/paginated?page=${page}&size=${size}`);
      return await processResponse(response);
    } catch (error) {
      console.error('Error fetching paginated categories:', error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot POST endpoint to create a new category.
   * Endpoint: POST /api/categories
   * @param {Object} categoryData - e.g., { name: 'Category1' }
   */
  createCategory: async (categoryData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryData),
      });
      return await processResponse(response);
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot PUT endpoint to update a category.
   * Endpoint: PUT /api/categories/{id}
   */
  updateCategory: async (id, categoryData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(categoryData),
      });
      return await processResponse(response);
    } catch (error) {
      console.error(`Error updating category ${id}:`, error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot DELETE endpoint to delete a category.
   * Endpoint: DELETE /api/categories/{id}
   */
  deleteCategory: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
        method: 'DELETE'
      });
      return await processResponse(response);
    } catch (error) {
      console.error(`Error deleting category ${id}:`, error);
      throw error;
    }
  },

  /**
   * Calls the Spring Boot GET endpoint to check the connection.
   * Endpoint: GET /api/categories/check
   */
  checkConnection: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories/check`, {
        headers: { 'Accept': 'text/plain' }
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.text();
    } catch (error) {
      console.error('Error checking connection:', error);
      throw error;
    }
  }
};
