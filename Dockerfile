# The built page is already in dist/, and the server needs nothing but Node.
FROM node:24-alpine
WORKDIR /farwater
COPY server.mjs voice.mjs songs.mjs ./
COPY src ./src
COPY dist ./dist
ENV PORT=8787 FARWATER_HOST=0.0.0.0 FARWATER_OWNER_HEADER=X-OpenHost-Is-Owner
EXPOSE 8787
# The world is kept in the server's own data folder, so an update never loses it.
CMD ["sh", "-c", "export CAMP_FILE=\"${BOTTLE_APP_DATA_DIR:?}/camps.json\" FARWATER_PUBLIC=\"https://${BOTTLE_APP_NAME:?}.${BOTTLE_ZONE_DOMAIN:?}\" && exec node server.mjs"]
