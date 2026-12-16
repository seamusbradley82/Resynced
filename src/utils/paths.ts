const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
	return `${basePath}/${path.replace(/^\/+/, '')}`;
}

export function withoutBase(path: string): string {
	if (!basePath) return path;
	if (path === basePath) return '/';
	return path.startsWith(`${basePath}/`) ? path.slice(basePath.length) : path;
}
