FROM nginx:1.29-alpine3.22

RUN mkdir /opt/app

COPY dist/heartstone-search/browser /usr/share/nginx/html
