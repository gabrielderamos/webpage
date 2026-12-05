import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [tailwindcss()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
            "@lang": fileURLToPath(new URL("./lang", import.meta.url)),
            "@css": fileURLToPath(new URL("./css", import.meta.url)),
        },
    },
});
