FROM node:18-alpine

ENV BACKEND_URL=http://0.0.0.0:5000


WORKDIR /app
COPY ./package.json .
RUN npm install

COPY . .

ENTRYPOINT ["node"]

CMD ["app.js"]