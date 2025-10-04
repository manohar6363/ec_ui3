# **App Name**: E-Commerce Central

## Core Features:

- User Authentication: Secure user login and signup using JWT tokens from the Django backend, providing role-based access (admin/user).
- Product Catalog: Display trending products and categorized products fetched dynamically from the backend `/api/products/` and `/api/categories/` endpoints.
- Product Details and Views Tracking: Display detailed product information, including name, description, price, and image, while tracking user product views by sending POST requests to `/api/product-views/`.
- Shopping Cart Management: Enable users to add, update, and remove items from their shopping cart by interacting with the `/api/cart/` endpoint. All modifications reflected with POST requests to the backend.
- Order Placement and History: Allow users to place orders (POST to `/api/orders/`) and view their order history (fetched from `/api/orders/`).
- AI Chatbot Support: Integrate an AI chatbot panel that sends user messages to the `/api/chat/` endpoint and displays AI-generated responses, including product suggestions and related details (images, names, prices, descriptions). The tool will evaluate previous turns of the conversation to ensure all product recommendations match the content of the chat.
- Admin Panel: Provide access to admin pages (restricted to admin users only) for managing products and categories, with options to add, edit, and delete items via API calls to the backend.

## Style Guidelines:

- Primary color: Soft blue (#A0D2EB) to create a calm and trustworthy shopping atmosphere.
- Background color: Light off-white (#F5F5F5), very desaturated, to ensure comfortable readability and accessibility.
- Accent color: Pale violet (#D2A0EB) for interactive elements and highlights, providing a gentle contrast and guiding user attention.
- Body and headline font: 'PT Sans' (sans-serif) to give the site a modern but accessible and friendly feel.
- Code font: 'Source Code Pro' (monospace) to differentiate and properly display any code snippets.
- Use consistent, minimalist icons sourced from a single library (e.g., FontAwesome or Material Icons) to ensure a unified visual language.
- Implement a responsive grid layout using Tailwind CSS, ensuring optimal viewing experience across different devices.
- Incorporate subtle transitions and animations (e.g., hover effects, loading spinners) to enhance user interaction and provide visual feedback.