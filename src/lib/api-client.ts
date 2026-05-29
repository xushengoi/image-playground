const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

function withBase(path: string): string {
    if (!path.startsWith('/')) return path;
    return `${BASE_PATH}${path}`;
}

export const apiUrls = {
    image: (filename: string) => withBase(`/api/image/${filename}`)
} as const;

export async function fetchAuthStatus(): Promise<Response> {
    return fetch(withBase('/api/auth-status'));
}

export async function postImages(formData: FormData): Promise<Response> {
    return fetch(withBase('/api/images'), {
        method: 'POST',
        body: formData
    });
}

export async function fetchImage(filename: string): Promise<Response> {
    return fetch(apiUrls.image(filename));
}

export async function postImageDelete(payload: {
    filenames: string[];
    passwordHash?: string;
}): Promise<Response> {
    return fetch(withBase('/api/image-delete'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
}
