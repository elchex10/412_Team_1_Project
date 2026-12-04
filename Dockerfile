
FROM node:22-alpine

WORKDIR /app

# Update Alpine packages to address known OS vulnerabilities.
RUN apk upgrade --no-cache

# Our application uses built-in Node.js modules.
# Remove npm tooling that is not needed at runtime.
RUN rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/lib/node_modules/corepack \
    /usr/local/bin/npm \
    /usr/local/bin/npx \
    /usr/local/bin/corepack

# Only copy the files needed to run the calculator.
COPY app.js server.js ./
COPY public ./public

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

# Start the application directly without npm.
CMD ["node", "server.js"]
