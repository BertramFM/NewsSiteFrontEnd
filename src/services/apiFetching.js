const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const fetchJson = async (path) => {
    const response = await fetch(`${API_BASE_URL}${path}`);
    if (!response.ok) {
        throw new Error(`Server responded with ${response.status} on ${path}`);
    }
    return response.json();
};

export const getAllArticles = () => fetchJson('/articles');

export const getAllTopics = () => fetchJson('/topics');
