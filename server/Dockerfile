# ---- build stage (compiles native modules if needed) ----
    FROM node:20-slim AS builder
    WORKDIR /app
    
    # Install build tools needed for modules like bcrypt
    RUN apt-get update && \
        apt-get install -y python3 make g++ build-essential --no-install-recommends && \
        rm -rf /var/lib/apt/lists/*
    
    # Copy package files first (leverages Docker cache)
    COPY package*.json ./
    
    # Install production deps only (change if you want dev deps too)
    RUN npm install --production
    
    # Copy app source
    COPY . .
    
    # ---- final stage ----
    FROM node:20-slim
    WORKDIR /app
    
    # Create a non-root user (optional but good practice)
    RUN groupadd -r app && useradd -r -g app app
    
    # Copy built artifacts and node_modules from builder stage
    COPY --from=builder /app /app
    
    # Ensure uploads dir exists and is writable (will be mounted in prod normally)
    RUN mkdir -p /app/uploads && chown -R app:app /app/uploads
    
    USER app
    
    # Set production env
    ENV NODE_ENV=production
    
    # Expose the port (app reads process.env.PORT || 5000)
    EXPOSE 5000
    
    # Run the app
    CMD ["node", "app.js"]
    