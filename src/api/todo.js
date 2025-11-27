import { apiAuthRequest } from '../apiClient';
import { API_BASE_URL } from '../config';

// GET /api/todos (JSON, tidak berubah)
export async function getTodos(token) {
    return apiAuthRequest('/todos', token, {
        method: 'GET',
    });
}

// POST /api/todos (JSON - masih bisa dipakai kalau tidak pakai file)
export async function createTodo(token, payload) {
    return apiAuthRequest('/todos', token, {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

// PATCH /api/todos/{id} (JSON - dipakai untuk toggle completed)
export async function updateTodo(token, id, payload) {
    return apiAuthRequest(`/todos/${id}`, token, {
        method: 'PATCH',
        body: JSON.stringify(payload),
    });
}

// DELETE /api/todos/{id} (JSON - sama seperti sebelumnya)
export async function deleteTodo(token, id) {
    await apiAuthRequest(`/todos/${id}`, token, {
        method: 'DELETE',
    });
}

/**
 * POST /api/todos dengan FormData (title + attachment)
 * Digunakan ketika user mengupload file dari React.
 */
export async function createTodoWithAttachment(token, { title, attachment }) {
    const formData = new FormData();
    formData.append('title', title);
    if (attachment) {
        formData.append('attachment', attachment);
    }

    const res = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
            // Perhatikan: JANGAN set Content-Type di sini
        },
        body: formData,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new Error(data?.message || 'Gagal membuat todo dengan lampiran');
    }

    return data;
}

/**
 * PATCH /api/todos/{id} hanya untuk ganti attachment
 * FormData hanya berisi field 'attachment'.
 */
export async function updateTodoAttachment(token, id, attachmentFile) {
    const formData = new FormData();
    formData.append('attachment', attachmentFile);

    const res = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: 'PATCH',
        headers: {
            Authorization: `Bearer ${token}`,
            // Lagi-lagi: JANGAN set Content-Type ketika pakai FormData
        },
        body: formData,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new Error(data?.message || 'Gagal mengganti lampiran todo');
    }

    return data;
}
