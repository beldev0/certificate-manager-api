FROM node:26.14-trixie

WORKDIR /app

COPY package*.json .

RUN npm install

COPY . .

CMD ["npm", "start"]