export function read(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        console.warn(`Could not read "${key}" from storage.`, error);
        return null;
    }
}

export function write(key: string, value: string | null): void {
    try {
        if (value === null) {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, value);
        }
    } catch (error) {
        console.warn(`Could not save "${key}" to storage.`, error);
    }
}
