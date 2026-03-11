// Client-side encryption has been removed for security reasons.
// Requests now rely on standard HTTPS and server-side validation.

const originalFetch = window.fetch;

window.fetch = async function () {
    let [resource, config] = arguments;

    // We only attach CSRF token to POST/PUT/DELETE requests hitting our API
    if (config && config.method && ['POST', 'PUT', 'DELETE'].includes(config.method.toUpperCase()) && resource.includes('api/')) {
        const tokenMeta = document.querySelector('meta[name="csrf-token"]');
        const token = tokenMeta ? tokenMeta.getAttribute('content') : '';

        config.headers = {
            ...config.headers,
            'X-CSRF-Token': token
        };

        // Ensure JSON content type unless it is FormData
        if (!(config.body instanceof FormData)) {
            config.headers['Content-Type'] = 'application/json';
        }
    }

    return originalFetch(resource, config);
};
