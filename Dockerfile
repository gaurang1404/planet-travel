# Use the official Node.js 22 Alpine image
FROM node:22-alpine

# Set the working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application
COPY . .

# Set environment variables
ENV PORT=3000
ENV DEV_HOST=127.0.0.1
ENV PROD_HOST=0.0.0.0
ENV ENV=production

# Document the application's port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
