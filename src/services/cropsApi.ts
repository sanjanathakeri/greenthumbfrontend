// src/services/cropsApi.ts

import { getAuthToken } from './authApi';

const API_BASE_URL = 'http://localhost:8000';

export interface CropsResponse {
  crops: string[];
}

/**
 * Get user's saved crops
 */
export async function getMyCrops(): Promise<string[]> {
  try {
    const token = getAuthToken();
    
    if (!token) {
      throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/crops/my-crops`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch crops');
    }

    const data: CropsResponse = await response.json();
    return data.crops;
  } catch (error) {
    console.error('Error fetching crops:', error);
    throw error;
  }
}

/**
 * Add a crop to user's list
 */
export async function addCrop(cropId: string): Promise<string[]> {
  try {
    const token = getAuthToken();
    
    if (!token) {
      throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/crops/add`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ crop_id: cropId }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to add crop');
    }

    const data: CropsResponse = await response.json();
    return data.crops;
  } catch (error) {
    console.error('Error adding crop:', error);
    throw error;
  }
}

/**
 * Remove a crop from user's list
 */
export async function removeCrop(cropId: string): Promise<string[]> {
  try {
    const token = getAuthToken();
    
    if (!token) {
      throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/crops/remove/${cropId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to remove crop');
    }

    const data: CropsResponse = await response.json();
    return data.crops;
  } catch (error) {
    console.error('Error removing crop:', error);
    throw error;
  }
}

/**
 * Update entire crops list (bulk update)
 */
export async function updateCrops(crops: string[]): Promise<string[]> {
  try {
    const token = getAuthToken();
    
    if (!token) {
      throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/crops/update`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ crops }),
    });

    if (!response.ok) {
      throw new Error('Failed to update crops');
    }

    const data: CropsResponse = await response.json();
    return data.crops;
  } catch (error) {
    console.error('Error updating crops:', error);
    throw error;
  }
}