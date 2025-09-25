# Base image
FROM node:18

# Create app directory
WORKDIR /usr/src/app

# A wildcard is used to ensure both package.json AND package-lock.json are copied
COPY package*.json ./

# Install app dependencies
RUN npm install

# Bundle app source
COPY package*.json ./
COPY /test ./test

# Expose the port on which the app will run
EXPOSE 8080

# Start the server using the production build
CMD ["npm","run", "test:pact"]

LABEL authors="nico"