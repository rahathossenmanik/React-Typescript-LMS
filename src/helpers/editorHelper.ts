export const sanitizeCodeAndPreTags = (html: string): string => {
    // Function to escape HTML content
    const escapeHtml = (str: string): string => {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    // Replace inner content of <code> and <pre> tags with escaped content
    return html
        .replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/gi, (_, p1) => {
            return `<pre>${escapeHtml(p1)}</pre>`;
        })
        .replace(/<pre>([\s\S]*?)<\/pre>/gi, (_, p1) => {
            return `<pre>${escapeHtml(p1)}</pre>`;
        })
        .replace(/<code>([\s\S]*?)<\/code>/gi, (_, p1) => {
            return `<code>${escapeHtml(p1)}</code>`;
        });
};

export const sanitizeHtml = (html: string): string => {
    // Remove script tags
    const withoutScripts = html; //sanitizeCodeAndPreTags(html);

    // Remove other potentially dangerous tags and attributes
    const sanitized = withoutScripts
        .replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '') // remove script tags
        // .replace(/on\w+="[^"]*"/g, '') // remove inline event handlers like onClick
        .replace(/javascript:/gi, ''); // remove JavaScript URLs

    return sanitized;
};
